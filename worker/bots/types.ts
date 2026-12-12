export type BotPlatform = 'telegram' | 'bale';

export interface TelegramUser { id: number }
export interface TelegramPhoto { file_id: string }
export interface TelegramMessage {
  message_id: number;
  chat: { id: number; type: string };
  from?: TelegramUser;
  text?: string;
  photo?: TelegramPhoto[];
}
export interface TelegramUpdate { update_id: number; message?: TelegramMessage }
export interface TelegramApiResult<T> { ok: boolean; result: T; description?: string }
