import type { ContentRepository, BotStateRepository } from '../ports';
import type { ContentValue } from '../../shared/content';

export function createD1ContentRepository(db: D1Database): ContentRepository {
  return {
    async readAll() {
      const result = await db.prepare('SELECT path, value_json FROM content_overrides')
        .all<{ path: string; value_json: string }>();
      return Object.fromEntries(result.results.map(row => [row.path, JSON.parse(row.value_json) as ContentValue]));
    },
    async get(path) {
      const row = await db.prepare('SELECT value_json FROM content_overrides WHERE path = ?')
        .bind(path).first<{ value_json: string }>();
      return row ? { found: true, value: JSON.parse(row.value_json) as ContentValue } : { found: false };
    },
    async put(path, value) {
      await db.prepare(
        'INSERT INTO content_overrides (path, value_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(path) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at',
      ).bind(path, JSON.stringify(value), new Date().toISOString()).run();
    },
    async deletePaths(paths) {
      if (paths.length) await db.batch(paths.map(path => db.prepare('DELETE FROM content_overrides WHERE path = ?').bind(path)));
    },
  };
}

export function createD1BotStateRepository(db: D1Database): BotStateRepository {
  return {
    async getPending(platform, chatId) {
      return db.prepare('SELECT field_path, expires_at FROM pending_photos WHERE platform = ? AND chat_id = ?')
        .bind(platform, chatId).first<{ field_path: string; expires_at: number }>();
    },
    async clearPending(platform, chatId) {
      const result = await db.prepare('DELETE FROM pending_photos WHERE platform = ? AND chat_id = ?')
        .bind(platform, chatId).run();
      return Boolean(result.meta.changes);
    },
    async setPending(platform, chatId, path, expiresAt) {
      await db.prepare(
        'INSERT INTO pending_photos (platform, chat_id, field_path, expires_at) VALUES (?, ?, ?, ?) ON CONFLICT(platform, chat_id) DO UPDATE SET field_path = excluded.field_path, expires_at = excluded.expires_at',
      ).bind(platform, chatId, path, expiresAt).run();
    },
    async claimUpdate(platform, updateId) {
      const result = await db.prepare('INSERT OR IGNORE INTO processed_updates (platform, update_id) VALUES (?, ?)')
        .bind(platform, updateId).run();
      return Boolean(result.meta.changes);
    },
  };
}
