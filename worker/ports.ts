import type { ContentOverrides, ContentValue } from '../shared/content';
import type { BotPlatform } from './bots/types';

export interface ContentRepository {
  readAll(): Promise<ContentOverrides>;
  get(path: string): Promise<{ found: true; value: ContentValue } | { found: false }>;
  put(path: string, value: ContentValue): Promise<void>;
  deletePaths(paths: string[]): Promise<void>;
}
export interface BotStateRepository {
  getPending(platform: BotPlatform, chatId: number): Promise<{ field_path: string; expires_at: number } | null>;
  clearPending(platform: BotPlatform, chatId: number): Promise<boolean>;
  setPending(platform: BotPlatform, chatId: number, path: string, expiresAt: number): Promise<void>;
  claimUpdate(platform: BotPlatform, updateId: number): Promise<boolean>;
}
export interface MediaStore {
  put(key: string, bytes: ArrayBuffer, contentType: string): Promise<void>;
  get(key: string): Promise<{ body: ReadableStream; headers: Headers } | null>;
}
export interface Services {
  content: ContentRepository;
  botState: BotStateRepository;
  media: MediaStore;
}
