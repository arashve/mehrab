import type { BotEnvironment } from './bots/config';

export interface Env extends BotEnvironment {
  DB: D1Database;
  MEDIA: R2Bucket;
}
