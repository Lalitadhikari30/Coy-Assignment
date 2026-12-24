import type Database from "better-sqlite3";
import { INCOMING_LIKER_IDS, SEED_PROFILES } from "./seed-data";

/**
 * Idempotently seeds profiles and incoming_likes without touching swipes.
 * Safe to run on startup or repeatedly via `npm run db:seed`.
 */
export function seedDatabase(db: Database.Database): void {
  const insertProfile = db.prepare(`
    INSERT OR IGNORE INTO profiles (
      id, name, age, bio, city, college, interests, photo_url, sort_order
    ) VALUES (
      @id, @name, @age, @bio, @city, @college, @interests, @photoUrl, @sortOrder
    )
  `);

  const insertIncomingLike = db.prepare(`
    INSERT OR IGNORE INTO incoming_likes (profile_id) VALUES (?)
  `);

  const seedTx = db.transaction(() => {
    for (const profile of SEED_PROFILES) {
      insertProfile.run({
        id: profile.id,
        name: profile.name,
        age: profile.age,
        bio: profile.bio,
        city: profile.city,
        college: profile.college,
        interests: JSON.stringify(profile.interests),
        photoUrl: profile.photoUrl,
        sortOrder: profile.sortOrder,
      });
    }

    for (const profileId of INCOMING_LIKER_IDS) {
      insertIncomingLike.run(profileId);
    }
  });

  seedTx();
}

/**
 * Wipes swipes, incoming_likes, and profiles, then seeds fresh data.
 * Only used by the explicit reset script (`npm run db:reset`).
 */
export function resetDatabase(db: Database.Database): void {
  const resetTx = db.transaction(() => {
    db.exec("DELETE FROM swipes;");
    db.exec("DELETE FROM incoming_likes;");
    db.exec("DELETE FROM profiles;");
    db.exec("DELETE FROM sqlite_sequence WHERE name = 'swipes';");
  });

  resetTx();
  seedDatabase(db);
}
