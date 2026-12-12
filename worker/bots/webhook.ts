import type { BotEnvironment as Env } from './config';
import type { Services } from '../ports';
import type { BotPlatform, TelegramUpdate } from './types';
import { adminIds, safeEqual } from './security';
import { handleMessage } from './commands';

export async function handleWebhook(request: Request, env: Env, services: Services, platform: BotPlatform) {
  if (platform === 'telegram') {
    const secret = env.TELEGRAM_WEBHOOK_SECRET?.trim();
    const supplied = request.headers.get('x-telegram-bot-api-secret-token') ?? '';
    if (!secret || !safeEqual(supplied, secret)) return new Response('Unauthorized', { status: 401 });
  } else {
    const secret = env.BALE_WEBHOOK_SECRET?.trim();
    if (!secret || new URL(request.url).pathname !== `/api/bale/${secret}`) {
      return new Response('Unauthorized', { status: 401 });
    }
  }

  const update = await request.json() as TelegramUpdate;
  if (!Number.isSafeInteger(update.update_id) || !update.message) return new Response('OK');
  const senderId = update.message.from?.id;
  if (!senderId || update.message.chat.type !== 'private') return new Response('OK');
  const firstToken = update.message.text?.trim().split(/\s+/, 1)[0].split('@', 1)[0].toLowerCase();
  if (firstToken !== '/id' && !adminIds(env, platform).has(senderId)) return new Response('OK');

  const inserted = await services.botState.claimUpdate(platform, update.update_id);
  if (inserted) await handleMessage(env, services, platform, update.message);
  return new Response('OK');
}
