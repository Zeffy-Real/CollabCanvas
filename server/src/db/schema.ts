import { getDb } from "./connection";

export function initDb() {
  const db = getDb();

  db.run(`
    CREATE TABLE IF NOT EXISTS boards (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL DEFAULT '未命名白板',
      description TEXT DEFAULT '',
      canvas_json TEXT DEFAULT '{}',
      thumbnail TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS templates (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      category TEXT NOT NULL DEFAULT '通用',
      canvas_json TEXT NOT NULL,
      thumbnail TEXT DEFAULT '',
      downloads INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
}
