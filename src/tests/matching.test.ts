import type Database from "better-sqlite3";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { openDatabase } from "@/db";
import { INCOMING_LIKER_IDS, SEED_PROFILES } from "@/db/seed-data";
import { seedDatabase } from "@/db/seed";
import {
  DuplicateSwipeError,
  NotFoundError,
  ValidationError,
  getFeed,
  getMatches,
  recordSwipe,
} from "@/lib/matching";

const ALLOWED_PROFILE_KEYS = [
  "age",
  "bio",
  "city",
  "college",
  "id",
  "interests",
  "name",
  "photoUrl",
];

describe("matching service", () => {
  let db: Database.Database;

  beforeEach(() => {
    db = openDatabase(":memory:");
  });

  afterEach(() => {
    db.close();
  });

  it("auto-seeds 36 profiles and 10 incoming likes, with at least 2 likers in the first 5", () => {
    const feed = getFeed(db);
    expect(feed).toHaveLength(36);
    expect(INCOMING_LIKER_IDS).toHaveLength(10);

    const firstFiveIds = feed.slice(0, 5).map((p) => p.id);
    const likersInFirstFive = firstFiveIds.filter((id) =>
      INCOMING_LIKER_IDS.includes(id)
    );
    expect(likersInFirstFive.length).toBeGreaterThanOrEqual(2);
  });

  it("returns matched: true and profile on mutual like", () => {
    const likerId = INCOMING_LIKER_IDS[0];
    const result = recordSwipe(db, { profileId: likerId, action: "like" });

    expect(result.matched).toBe(true);
    if (result.matched) {
      expect(result.profile.id).toBe(likerId);
      expect(Object.keys(result.profile).sort()).toEqual(ALLOWED_PROFILE_KEYS);
    }

    const matches = getMatches(db);
    expect(matches).toHaveLength(1);
    expect(matches[0].profile.id).toBe(likerId);
    expect(matches[0].isNew).toBe(true);
  });

  it("returns matched: false when liking someone who did not like the user", () => {
    const nonLiker = SEED_PROFILES.find(
      (p) => !INCOMING_LIKER_IDS.includes(p.id)
    )!;

    const result = recordSwipe(db, { profileId: nonLiker.id, action: "like" });

    expect(result).toEqual({ matched: false });
    expect(getMatches(db)).toHaveLength(0);
  });

  it("returns matched: false and creates no match when passing on a liker", () => {
    const likerId = INCOMING_LIKER_IDS[0];

    const result = recordSwipe(db, { profileId: likerId, action: "pass" });

    expect(result).toEqual({ matched: false });
    expect(getMatches(db)).toHaveLength(0);

    // Passing removes them from future feeds without leaking they liked the user.
    const remainingIds = getFeed(db).map((p) => p.id);
    expect(remainingIds).not.toContain(likerId);
  });

  it("never creates a match across consecutive passes including multiple incoming likers", () => {
    const sequence = [
      SEED_PROFILES[0].id, // p01 non-liker
      SEED_PROFILES[1].id, // p02 liker
      SEED_PROFILES[2].id, // p03 non-liker
      SEED_PROFILES[3].id, // p04 liker
      SEED_PROFILES[7].id, // p08 liker
      SEED_PROFILES[10].id, // p11 liker
      SEED_PROFILES[14].id, // p15 liker
      SEED_PROFILES[17].id, // p18 liker
      SEED_PROFILES[21].id, // p22 liker
    ];

    for (const profileId of sequence) {
      const res = recordSwipe(db, { profileId, action: "pass" });
      expect(res).toEqual({ matched: false });
      expect(getMatches(db)).toHaveLength(0);
    }

    const rows = db
      .prepare("SELECT profile_id, action, matched FROM swipes ORDER BY id ASC")
      .all() as { profile_id: string; action: string; matched: number }[];
    expect(rows).toHaveLength(sequence.length);
    for (const row of rows) {
      expect(row.action).toBe("pass");
      expect(row.matched).toBe(0);
    }

    const remainingIds = getFeed(db).map((p) => p.id);
    for (const profileId of sequence) {
      expect(remainingIds).not.toContain(profileId);
    }
  });

  it("enforces pass can never match at the database constraint level", () => {
    const likerId = INCOMING_LIKER_IDS[0];
    expect(() =>
      db
        .prepare(
          "INSERT INTO swipes (profile_id, action, matched, created_at) VALUES (?, 'pass', 1, ?)"
        )
        .run(likerId, new Date().toISOString())
    ).toThrow();
  });

  it("throws 409 DuplicateSwipeError on repeat swipe", () => {
    const firstId = SEED_PROFILES[0].id;
    recordSwipe(db, { profileId: firstId, action: "like" });

    expect(() =>
      recordSwipe(db, { profileId: firstId, action: "pass" })
    ).toThrow(DuplicateSwipeError);

    expect(() =>
      recordSwipe(db, { profileId: firstId, action: "like" })
    ).toThrow(DuplicateSwipeError);
  });

  it("throws 400 ValidationError for invalid input", () => {
    expect(() => recordSwipe(db, null)).toThrow(ValidationError);
    expect(() => recordSwipe(db, {})).toThrow(ValidationError);
    expect(() => recordSwipe(db, { profileId: "", action: "like" })).toThrow(
      ValidationError
    );
    expect(() =>
      recordSwipe(db, { profileId: "p01", action: "superlike" })
    ).toThrow(ValidationError);
    expect(() =>
      recordSwipe(db, { profileId: 123, action: "like" })
    ).toThrow(ValidationError);
  });

  it("throws 404 NotFoundError for unknown profileId", () => {
    expect(() =>
      recordSwipe(db, { profileId: "does-not-exist", action: "like" })
    ).toThrow(NotFoundError);
  });

  it("never returns a previously swiped profile in the feed", () => {
    const likedId = SEED_PROFILES[0].id;
    const passedId = SEED_PROFILES[1].id;

    recordSwipe(db, { profileId: likedId, action: "like" });
    recordSwipe(db, { profileId: passedId, action: "pass" });

    const feedIds = getFeed(db).map((p) => p.id);
    expect(feedIds).toHaveLength(34);
    expect(feedIds).not.toContain(likedId);
    expect(feedIds).not.toContain(passedId);
  });

  it("exposes no incoming-like fields or hints in the feed", () => {
    const feed = getFeed(db);
    for (const profile of feed) {
      expect(Object.keys(profile).sort()).toEqual(ALLOWED_PROFILE_KEYS);
      const serialized = JSON.stringify(profile).toLowerCase();
      expect(serialized).not.toContain("liked");
      expect(serialized).not.toContain("incoming");
      expect(serialized).not.toContain("matched");
    }

    // Feed order must stay identical even if incoming_likes is completely emptied.
    const orderWithLikes = getFeed(db).map((p) => p.id);
    db.exec("DELETE FROM incoming_likes;");
    const orderWithoutLikes = getFeed(db).map((p) => p.id);
    expect(orderWithoutLikes).toEqual(orderWithLikes);
  });

  it("marks only the latest mutual match as new", () => {
    const firstLiker = INCOMING_LIKER_IDS[0];
    const secondLiker = INCOMING_LIKER_IDS[1];

    recordSwipe(db, { profileId: firstLiker, action: "like" });
    recordSwipe(db, { profileId: secondLiker, action: "like" });

    const matches = getMatches(db);
    expect(matches).toHaveLength(2);
    expect(matches[0].profile.id).toBe(secondLiker);
    expect(matches[0].isNew).toBe(true);
    expect(matches[1].profile.id).toBe(firstLiker);
    expect(matches[1].isNew).toBe(false);
  });

  it("preserves swipes when re-running seedDatabase", () => {
    const targetId = INCOMING_LIKER_IDS[0];
    recordSwipe(db, { profileId: targetId, action: "like" });

    seedDatabase(db);

    expect(getFeed(db)).toHaveLength(35);
    expect(getMatches(db)).toHaveLength(1);
    expect(() =>
      recordSwipe(db, { profileId: targetId, action: "pass" })
    ).toThrow(DuplicateSwipeError);
  });
});
