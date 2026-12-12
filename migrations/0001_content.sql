CREATE TABLE IF NOT EXISTS content_overrides (
  path TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS pending_photos (
  platform TEXT NOT NULL,
  chat_id INTEGER NOT NULL,
  field_path TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (platform, chat_id)
);

CREATE TABLE IF NOT EXISTS processed_updates (
  platform TEXT NOT NULL,
  update_id INTEGER NOT NULL,
  PRIMARY KEY (platform, update_id)
);
