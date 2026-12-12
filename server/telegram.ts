import { randomUUID } from 'node:crypto';
import path from 'node:path';
import {
  getContentOverride,
  normalizeEditablePath,
  readContentOverrides,
  resetContentOverride,
  saveUploadedImage,
  setContentOverride,
  type ContentValue,
} from './content-store.ts';

interface TelegramUser {
  id: number;
}

interface TelegramPhoto {
  file_id: string;
}

interface TelegramMessage {
  message_id: number;
  chat: { id: number; type: string };
  from?: TelegramUser;
  text?: string;
  photo?: TelegramPhoto[];
}

interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
}

interface TelegramApiResult<T> {
  ok: boolean;
  result: T;
  description?: string;
}

const HELP_TEXT = [
  'بات مدیریت محتوای مهرآب',
  '',
  '/fields — مسیرهای نمونه',
  '/get مسیر — دیدن مقدار ویرایش‌شده',
  '/set مسیر متن — تغییر متن',
  '/set مسیر json:... — تغییر مقدار JSON',
  '/photo مسیر — فرستادن عکس برای یک فیلد تصویری',
  '/reset مسیر — برگشت به مقدار پیش‌فرض کد',
  '/cancel — لغو انتظار عکس',
  '/list — دیدن تغییرها',
  '/link — لینک همین بات',
  '',
  'تغییرها ذخیره می‌شوند و سایت حداکثر تا ۳۰ ثانیه بعد تازه می‌شود.',
].join('\n');

const FIELDS_TEXT = [
  'نمونه مسیرها:',
  'home.hero.title',
  'home.products.cards[web-portal].title',
  'home.capabilities.heading',
  'about.hero.subtitle',
  'about.sections.overviewTech.title',
  'about.sections.overviewTech.paragraphs[0]',
  'gallery.posts[feat-web-portal-v4].title',
  'gallery.posts[feat-web-portal-v4].summary',
  'gallery.posts[feat-web-portal-v4].image',
  'gallery.categories[android].label',
  'shell.footer.description',
  'shell.railItems[gallery].label',
  'shell.appPreview.title',
  '',
  'برای تغییر فهرست کامل پست‌ها، JSON آرایه را با /set gallery.posts json:[...] بفرست.',
].join('\n');

const pendingPhotos = new Map<number, string>();

function escapeError(error: unknown) {
  return error instanceof Error ? error.message : 'خطای نامشخص';
}

export async function startTelegramBot(token: string, adminIds: Set<number>) {
  if (!token || adminIds.size === 0) {
    console.warn('Telegram bot disabled: configure TELEGRAM_BOT_TOKEN and TELEGRAM_ADMIN_IDS.');
    return;
  }

  const apiBase = `https://api.telegram.org/bot${token}`;

  async function telegram<T>(method: string, payload: Record<string, unknown> = {}): Promise<T> {
    const response = await fetch(`${apiBase}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(65_000),
    });
    const result = (await response.json()) as TelegramApiResult<T>;
    if (!response.ok || !result.ok) throw new Error(result.description ?? `Telegram ${method} failed.`);
    return result.result;
  }

  async function sendMessage(chatId: number, text: string) {
    const safeText = text.length > 3800 ? `${text.slice(0, 3780)}\n…` : text;
    await telegram('sendMessage', { chat_id: chatId, text: safeText });
  }

  async function handlePhoto(message: TelegramMessage) {
    const fieldPath = pendingPhotos.get(message.chat.id);
    if (!fieldPath || !message.photo?.length) return false;
    pendingPhotos.delete(message.chat.id);

    const photo = message.photo[message.photo.length - 1];
    const file = await telegram<{ file_path: string }>('getFile', { file_id: photo.file_id });
    const filePath = file.file_path;
    const extension = path.extname(filePath).toLowerCase();
    const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);
    if (!allowedExtensions.has(extension)) {
      await sendMessage(message.chat.id, 'فرمت عکس پشتیبانی نمی‌شود. JPG، PNG یا WebP بفرست.');
      return true;
    }

    const imageResponse = await fetch(`https://api.telegram.org/file/bot${token}/${filePath}`, {
      signal: AbortSignal.timeout(65_000),
    });
    if (!imageResponse.ok) throw new Error('دانلود عکس از تلگرام ناموفق بود.');
    const declaredSize = Number(imageResponse.headers.get('content-length'));
    if (Number.isFinite(declaredSize) && declaredSize > 10 * 1024 * 1024) {
      await sendMessage(message.chat.id, 'حجم عکس باید کمتر از ۱۰ مگابایت باشد.');
      return true;
    }
    const imageBytes = new Uint8Array(await imageResponse.arrayBuffer());
    if (imageBytes.byteLength > 10 * 1024 * 1024) {
      await sendMessage(message.chat.id, 'حجم عکس باید کمتر از ۱۰ مگابایت باشد.');
      return true;
    }

    const fileName = `${randomUUID()}${extension}`;
    await saveUploadedImage(fileName, imageBytes);
    await setContentOverride(fieldPath, `/uploads/${fileName}`);
    await sendMessage(message.chat.id, `عکس ذخیره شد. مسیر: ${fieldPath}`);
    return true;
  }

  async function handleMessage(message: TelegramMessage) {
    const senderId = message.from?.id;
    if (!senderId || !adminIds.has(senderId) || message.chat.type !== 'private') return;

    try {
      if (await handlePhoto(message)) return;
      const text = message.text?.trim();
      if (!text) return;
      const command = text.split(/\s+/, 1)[0].split('@', 1)[0].toLowerCase();
      const remainder = text.slice(text.indexOf(' ') + 1).trim();

      if (command === '/start' || command === '/help') {
        await sendMessage(message.chat.id, HELP_TEXT);
        return;
      }

      if (command === '/fields') {
        await sendMessage(message.chat.id, FIELDS_TEXT);
        return;
      }

      if (command === '/link') {
        const bot = await telegram<{ username: string }>('getMe');
        await sendMessage(message.chat.id, `https://t.me/${bot.username}`);
        return;
      }

      if (command === '/cancel') {
        const cancelled = pendingPhotos.delete(message.chat.id);
        await sendMessage(message.chat.id, cancelled ? 'فرستادن عکس لغو شد.' : 'کاری برای لغو نیست.');
        return;
      }

      if (command === '/list') {
        const overrides = await readContentOverrides();
        const paths = Object.keys(overrides);
        await sendMessage(
          message.chat.id,
          paths.length ? paths.slice(0, 60).join('\n') : 'هنوز محتوایی ویرایش نشده است.',
        );
        return;
      }

      if (command === '/get') {
        if (!remainder) throw new Error('مسیر را بنویس. نمونه: /get home.hero.title');
        const result = await getContentOverride(remainder);
        await sendMessage(
          message.chat.id,
          result.found
            ? `${remainder}\n${typeof result.value === 'string' ? result.value : JSON.stringify(result.value, null, 2)}`
            : 'برای این مسیر تغییری ذخیره نشده؛ مقدار پیش‌فرض سایت استفاده می‌شود.',
        );
        return;
      }

      if (command === '/set') {
        const match = remainder.match(/^(\S+)\s+([\s\S]+)$/);
        if (!match) throw new Error('نمونه: /set home.hero.title متن جدید\nبرای JSON از json: استفاده کن.');
        const fieldPath = normalizeEditablePath(match[1]);
        const input = match[2].trim();
        let value: ContentValue = input;
        if (input.startsWith('json:')) {
          try {
            value = JSON.parse(input.slice(5).trim()) as ContentValue;
          } catch {
            throw new Error('JSON معتبر نیست.');
          }
        }
        await setContentOverride(fieldPath, value);
        await sendMessage(message.chat.id, `ذخیره شد: ${fieldPath}\nسایت تا ۳۰ ثانیه دیگر تازه می‌شود.`);
        return;
      }

      if (command === '/reset') {
        if (!remainder) throw new Error('مسیر را بنویس. نمونه: /reset home.hero.title');
        const count = await resetContentOverride(remainder);
        await sendMessage(
          message.chat.id,
          count ? `${count} تغییر پاک شد؛ مقدار پیش‌فرض برگشت.` : 'تغییری برای این مسیر پیدا نشد.',
        );
        return;
      }

      if (command === '/photo') {
        if (!remainder) throw new Error('مسیر فیلد عکس را بنویس. نمونه: /photo gallery.posts[feat-web-portal-v4].image');
        const fieldPath = normalizeEditablePath(remainder);
        if (!/\.(image|bannerImage|src)$/.test(fieldPath)) {
          throw new Error('مسیر عکس باید به image، bannerImage یا src ختم شود.');
        }
        pendingPhotos.set(message.chat.id, fieldPath);
        await sendMessage(message.chat.id, `عکس را بفرست تا روی ${fieldPath} ذخیره شود.`);
        return;
      }

      await sendMessage(message.chat.id, 'دستور را نشناختم. /help را بزن.');
    } catch (error) {
      await sendMessage(message.chat.id, `خطا: ${escapeError(error)}`);
    }
  }

  let offset = 0;
  let backoffMs = 1000;
  console.info(`Telegram content bot starting for ${adminIds.size} admin account(s).`);

  while (true) {
    try {
      const updates = await telegram<TelegramUpdate[]>('getUpdates', {
        offset,
        timeout: 50,
        allowed_updates: ['message'],
      });
      backoffMs = 1000;
      for (const update of updates) {
        offset = update.update_id + 1;
        if (update.message) await handleMessage(update.message);
      }
    } catch (error) {
      console.error(`Telegram polling failed: ${escapeError(error)}`);
      await new Promise((resolve) => setTimeout(resolve, backoffMs));
      backoffMs = Math.min(backoffMs * 2, 30_000);
    }
  }
}
