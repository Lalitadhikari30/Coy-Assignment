import type Database from "better-sqlite3";

/**
 * Creates the SQLite schema if it does not already exist.
 *
 * Tables:
 * - profiles: fictional user profiles shown in Discover
 * - incoming_likes: profiles that have already liked the logged-in user (server-private)
 * - swipes: decisions made by the logged-in user (profile_id UNIQUE prevents double swipes)
 */
export function initSchema(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      age INTEGER NOT NULL CHECK (age >= 18),
      bio TEXT NOT NULL,
      city TEXT NOT NULL,
      college TEXT NOT NULL,
      interests TEXT NOT NULL,
      photo_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS incoming_likes (
      profile_id TEXT PRIMARY KEY,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS swipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      profile_id TEXT NOT NULL UNIQUE,
      action TEXT NOT NULL CHECK (action IN ('like', 'pass')),
      matched INTEGER NOT NULL DEFAULT 0 CHECK (matched IN (0, 1)),
      created_at TEXT NOT NULL,
      CHECK (NOT (action = 'pass' AND matched = 1)),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );
  `);
}
