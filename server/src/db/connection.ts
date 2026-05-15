import { Database } from "bun:sqlite";
import { mkdirSync } from "fs";
import { join } from "path";

const DB_PATH = process.env.DATABASE_PATH || "./data/collab-canvas.db";

let db: Database | null = null;

export function getDb(): Database {
  if (db) return db;

  const dir = join(DB_PATH, "..");
  mkdirSync(dir, { recursive: true });

  db = new Database(DB_PATH);
  db.run("PRAGMA journal_mode = WAL");
  db.run("PRAGMA foreign_keys = ON");
  return db;
}
