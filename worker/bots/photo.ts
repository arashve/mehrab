import type { BotEnvironment as Env } from './config';
import type { Services } from '../ports';
import type { BotPlatform, TelegramMessage } from './types';
import { botApi, botConfig, sendMessage } from './transport';
import { setContentOverride } from '../content/service';

export async function handlePhoto(env: Env, services: Services, platform: BotPlatform, message: TelegramMessage) {
  const pending = await services.botState.getPending(platform, message.chat.id);
  if (!pending) return false;
  if (pending.expires_at <= Date.now()) {
    await services.botState.clearPending(platform, message.chat.id);
    return false;
  }
  if (!message.photo?.length) return false;
  await services.botState.clearPending(platform, message.chat.id);

  const photo = message.photo[message.photo.length - 1];
  const file = await botApi<{ file_path: string }>(env, platform, 'getFile', { file_id: photo.file_id });
  const extension = file.file_path.split('.').pop()?.toLowerCase() ?? '';
  const allowedExtensions = new Set(['jpg', 'jpeg', 'png', 'webp']);
  if (!allowedExtensions.has(extension)) {
    await sendMessage(env, platform, message.chat.id, 'فرمت عکس پشتیبانی نمی‌شود. JPG، PNG یا WebP بفرست.');
    return true;
  }

  const { fileBase } = botConfig(env, platform);
  const response = await fetch(`${fileBase}/${file.file_path}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error('دانلود عکس از پیام‌رسان ناموفق بود.');
  const declaredSize = Number(response.headers.get('content-length'));
  if (Number.isFinite(declaredSize) && declaredSize > 10 * 1024 * 1024) {
    await sendMessage(env, platform, message.chat.id, 'حجم عکس باید کمتر از ۱۰ مگابایت باشد.');
    return true;
  }
  const imageBytes = await response.arrayBuffer();
  if (imageBytes.byteLength > 10 * 1024 * 1024) {
    await sendMessage(env, platform, message.chat.id, 'حجم عکس باید کمتر از ۱۰ مگابایت باشد.');
    return true;
  }

  const key = `${crypto.randomUUID()}.${extension}`;
  const contentType = extension === 'jpg' ? 'image/jpeg' : `image/${extension}`;
  await services.media.put(key, imageBytes, contentType);
  await setContentOverride(services.content, pending.field_path, `/uploads/${key}`);
  await sendMessage(env, platform, message.chat.id, `عکس ذخیره شد. مسیر: ${pending.field_path}\nصفحهٔ سایت را تازه‌سازی کن.`);
  return true;
}
