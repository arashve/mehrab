import type { BotEnvironment as Env } from './config';
import type { BotPlatform } from './types';

export function safeEqual(left: string, right: string) {
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let index = 0; index < left.length; index += 1) mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return mismatch === 0;
}

export function adminIds(env: Env, platform: BotPlatform) {
  return new Set(
    ((platform === 'telegram' ? env.TELEGRAM_ADMIN_IDS : env.BALE_ADMIN_IDS) ?? '')
      .split(',')
      .map((value) => Number(value.trim()))
      .filter((value) => Number.isSafeInteger(value) && value > 0),
  );
}
