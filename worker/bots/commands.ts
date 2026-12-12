import type { BotEnvironment as Env } from './config';
import type { Services } from '../ports';
import type { BotPlatform, TelegramMessage } from './types';
import { normalizeContentPath, type ContentValue } from '../../shared/content';
import { getContentOverride, getArrayOverride, setContentOverride, resetContentOverride } from '../content/service';
import { botApi, sendMessage } from './transport';
import { adminIds } from './security';
import { HELP_TEXT, FIELDS_TEXT } from './copy';
import { handlePhoto } from './photo';
import { escapeError } from '../errors';

export async function handleMessage(env: Env, services: Services, platform: BotPlatform, message: TelegramMessage) {
  const senderId = message.from?.id;
  if (!senderId || message.chat.type !== 'private') return;
  try {
    const text = message.text?.trim();
    const firstToken = text?.split(/\s+/, 1)[0].split('@', 1)[0].toLowerCase();
    if (firstToken === '/id') {
      await sendMessage(env, platform, message.chat.id, `${platform} ID: ${senderId}`);
      return;
    }
    if (!adminIds(env, platform).has(senderId)) return;
    if (await handlePhoto(env, services, platform, message)) return;
    if (!text) return;
    const command = firstToken ?? '';
    const remainder = text.slice(text.indexOf(' ') + 1).trim();

    if (command === '/start' || command === '/help') {
      await sendMessage(env, platform, message.chat.id, HELP_TEXT);
      return;
    }
    if (command === '/fields') {
      await sendMessage(env, platform, message.chat.id, FIELDS_TEXT);
      return;
    }
    if (command === '/link') {
      const bot = await botApi<{ username: string }>(env, platform, 'getMe');
      const host = platform === 'telegram' ? 'https://t.me' : 'https://ble.ir';
      await sendMessage(env, platform, message.chat.id, `${host}/${bot.username}`);
      return;
    }
    if (command === '/cancel') {
      const pending = await services.botState.clearPending(platform, message.chat.id);
      await sendMessage(env, platform, message.chat.id, pending ? 'فرستادن عکس لغو شد.' : 'کاری برای لغو نیست.');
      return;
    }
    if (command === '/list') {
      const overrides = await services.content.readAll();
      const paths = Object.keys(overrides);
      await sendMessage(env, platform, message.chat.id, paths.length ? paths.slice(0, 60).join('\n') : 'هنوز محتوایی ویرایش نشده است.');
      return;
    }
    if (command === '/post') {
      const [action, ...args] = remainder.split(/\s+/);
      if (action === 'add') {
        const fields = remainder.slice(action.length).trim().split('|').map((field) => field.trim());
        if (fields.length !== 6 || fields.some((field) => !field)) {
          throw new Error('نمونه: /post add web | عنوان | خلاصه | متن جایگزین عکس | ۳ دقیقه مطالعه | نویسنده');
        }
        const [category, title, summary, imageAlt, readTime, author] = fields;
        if (category !== 'android' && category !== 'web' && category !== 'abfa') {
          throw new Error('دسته باید android، web یا abfa باشد.');
        }
        if (title.length > 180 || summary.length > 1200 || imageAlt.length > 300 || readTime.length > 80 || author.length > 120) {
          throw new Error('یکی از فیلدها بیش از حد طولانی است.');
        }
        const categoryLabel = category === 'android' ? 'پست‌های اندروید' : category === 'web' ? 'پست‌های وب' : 'پست‌های آبفا';
        const id = `post-${crypto.randomUUID()}`;
        const post: ContentValue = { id, category, categoryLabel, title, summary, image: '', imageAlt, readTime, author };
        await setContentOverride(services.content, `gallery.additionalPosts[${id}]`, post);
        await services.botState.setPending(platform, message.chat.id, `gallery.posts[${id}].image`, Date.now() + 10 * 60_000);
        await sendMessage(env, platform, message.chat.id, `پست ساخته شد: ${id}\nحالا عکسش را بفرست؛ یا /cancel بزن.`);
        return;
      }
      if (action === 'delete' && args[0]) {
        const id = args[0];
        if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('شناسهٔ پست معتبر نیست.');
        const customPost = await getContentOverride(services.content, `gallery.additionalPosts[${id}]`);
        const rootPosts = await getContentOverride(services.content, 'gallery.posts');
        const filteredRoot = rootPosts.found && Array.isArray(rootPosts.value)
          ? rootPosts.value.filter((post) => !post || typeof post !== 'object' || Array.isArray(post) || post.id !== id)
          : undefined;
        if (customPost.found) await resetContentOverride(services.content, `gallery.additionalPosts[${id}]`);
        if (filteredRoot && rootPosts.found && Array.isArray(rootPosts.value) && filteredRoot.length !== rootPosts.value.length) {
          await setContentOverride(services.content, 'gallery.posts', filteredRoot);
        } else if (!customPost.found) {
          const hiddenIds = await getArrayOverride(services.content, 'gallery.hiddenPostIds');
          if (!hiddenIds.includes(id)) hiddenIds.push(id);
          await setContentOverride(services.content, 'gallery.hiddenPostIds', hiddenIds);
        }
        await sendMessage(env, platform, message.chat.id, `درخواست حذف پست ${id} ثبت شد.`);
        return;
      }
      throw new Error('/post add برای افزودن یا /post delete شناسه برای حذف.');
    }
    if (command === '/get') {
      if (!remainder) throw new Error('مسیر را بنویس. نمونه: /get home.hero.title');
      const result = await getContentOverride(services.content, remainder);
      await sendMessage(
        env, platform, message.chat.id,
        result.found
          ? `${remainder}\n${typeof result.value === 'string' ? result.value : JSON.stringify(result.value, null, 2)}`
          : 'برای این مسیر تغییری ذخیره نشده؛ مقدار پیش‌فرض سایت استفاده می‌شود.',
      );
      return;
    }
    if (command === '/set') {
      const match = remainder.match(/^(\S+)\s+([\s\S]+)$/);
      if (!match) throw new Error('نمونه: /set home.hero.title متن جدید\nبرای JSON از json: استفاده کن.');
      const fieldPath = normalizeContentPath(match[1]);
      const input = match[2].trim();
      let value: ContentValue = input;
      if (input.startsWith('json:')) {
        try { value = JSON.parse(input.slice(5).trim()) as ContentValue; }
        catch { throw new Error('JSON معتبر نیست.'); }
      }
      await setContentOverride(services.content, fieldPath, value);
      await sendMessage(env, platform, message.chat.id, `ذخیره شد: ${fieldPath}\nصفحهٔ سایت را تازه‌سازی کن.`);
      return;
    }
    if (command === '/reset') {
      if (!remainder) throw new Error('مسیر را بنویس. نمونه: /reset home.hero.title');
      const count = await resetContentOverride(services.content, remainder);
      await sendMessage(env, platform, message.chat.id, count ? `${count} تغییر پاک شد؛ مقدار پیش‌فرض برگشت.` : 'تغییری برای این مسیر پیدا نشد.');
      return;
    }
    if (command === '/photo') {
      if (!remainder) throw new Error('مسیر فیلد عکس را بنویس. نمونه: /photo gallery.posts[feat-web-portal-v4].image');
      const fieldPath = normalizeContentPath(remainder);
      if (!/\.(image|bannerImage|src)$/.test(fieldPath)) {
        throw new Error('مسیر عکس باید به image، bannerImage یا src ختم شود.');
      }
      await services.botState.setPending(platform, message.chat.id, fieldPath, Date.now() + 10 * 60_000);
      await sendMessage(env, platform, message.chat.id, `عکس را بفرست تا روی ${fieldPath} ذخیره شود.`);
      return;
    }
    await sendMessage(env, platform, message.chat.id, 'دستور را نشناختم. /help را بزن.');
  } catch (error) {
    await sendMessage(env, platform, message.chat.id, `خطا: ${escapeError(error)}`);
  }
}
