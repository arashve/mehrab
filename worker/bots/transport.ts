import type { BotEnvironment as Env } from './config';
import type { BotPlatform, TelegramApiResult } from './types';

export function botConfig(env: Env, platform: BotPlatform) {
  const token = platform === 'telegram' ? env.TELEGRAM_BOT_TOKEN : env.BALE_BOT_TOKEN;
  if (!token) throw new Error('بات تنظیم نشده است.');
  return {
    token,
    apiBase: platform === 'telegram'
      ? `https://api.telegram.org/bot${token}`
      : `https://tapi.bale.ai/bot${token}`,
    fileBase: platform === 'telegram'
      ? `https://api.telegram.org/file/bot${token}`
      : `https://tapi.bale.ai/file/bot${token}`,
  };
}

export async function botApi<T>(env: Env, platform: BotPlatform, method: string, payload: Record<string, unknown> = {}): Promise<T> {
  const { apiBase } = botConfig(env, platform);
  const response = await fetch(`${apiBase}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20_000),
  });
  const result = await response.json() as TelegramApiResult<T>;
  if (!response.ok || !result.ok) throw new Error(result.description ?? `${platform} ${method} failed.`);
  return result.result;
}

export async function sendMessage(env: Env, platform: BotPlatform, chatId: number, text: string) {
  const safeText = text.length > 3800 ? `${text.slice(0, 3780)}\n…` : text;
  await botApi(env, platform, 'sendMessage', { chat_id: chatId, text: safeText });
}
