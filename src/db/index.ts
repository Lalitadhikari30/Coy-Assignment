import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { initSchema } from "./schema";
import { seedDatabase } from "./seed";

const DEFAULT_DB_PATH = path.join(process.cwd(), "data", "coy.db");

export function getDbPath(): string {
  return process.env.COY_DB_PATH || DEFAULT_DB_PATH;
}

/**
 * Opens a SQLite database at the given path, enables WAL + foreign keys,
 * ensures tables exist, and auto-seeds if the profiles table is empty.
 */
export function openDatabase(dbPath: string = getDbPath()): Database.Database {
  if (dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  initSchema(db);

  const countRow = db
    .prepare("SELECT COUNT(*) as count FROM profiles")
    .get() as { count: number };

  if (countRow.count === 0) {
    seedDatabase(db);
  }

  return db;
}

const globalForDb = globalThis as typeof globalThis & {
  __coyDb?: Database.Database;
};

/**
 * Returns the singleton server database connection.
 * Automatically creates and seeds the DB on first run so reviewers
 * only need `npm install && npm run dev`.
 */
export function getDb(): Database.Database {
  if (!globalForDb.__coyDb) {
    globalForDb.__coyDb = openDatabase();
  }
  return globalForDb.__coyDb;
}
