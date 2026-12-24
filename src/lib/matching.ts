import type Database from "better-sqlite3";
import { z } from "zod";
import type {
  MatchItem,
  PublicProfile,
  SwipeResponse,
} from "./types";

interface ProfileRow {
  id: string;
  name: string;
  age: number;
  bio: string;
  city: string;
  college: string;
  interests: string;
  photo_url: string;
}

interface MatchRow extends ProfileRow {
  matched_at: string;
}

export const swipeInputSchema = z.object({
  profileId: z.string().trim().min(1, "profileId is required"),
  action: z.enum(["like", "pass"]),
});

export class MatchingError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class ValidationError extends MatchingError {
  constructor(message: string) {
    super(400, message);
  }
}

export class NotFoundError extends MatchingError {
  constructor(message: string) {
    super(404, message);
  }
}

export class DuplicateSwipeError extends MatchingError {
  constructor(message: string) {
    super(409, message);
  }
}

function toPublicProfile(row: ProfileRow): PublicProfile {
  let interests: string[] = [];
  try {
    const parsed = JSON.parse(row.interests);
    if (Array.isArray(parsed)) {
      interests = parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    interests = [];
  }

  return {
    id: row.id,
    name: row.name,
    age: row.age,
    bio: row.bio,
    city: row.city,
    college: row.college,
    interests,
    photoUrl: row.photo_url,
  };
}

/**
 * Returns only profiles the user has not yet swiped on.
 * Privacy guarantee: this query NEVER touches `incoming_likes`, so neither
 * the response payload nor the feed order can leak who liked the user.
 */
export function getFeed(db: Database.Database): PublicProfile[] {
  const rows = db
    .prepare(
      `
      SELECT
        p.id,
        p.name,
        p.age,
        p.bio,
        p.city,
        p.college,
        p.interests,
        p.photo_url
      FROM profiles p
      WHERE NOT EXISTS (
        SELECT 1 FROM swipes s WHERE s.profile_id = p.id
      )
      ORDER BY p.sort_order ASC, p.id ASC
      `
    )
    .all() as ProfileRow[];

  return rows.map(toPublicProfile);
}

/**
 * Records a single swipe and checks for a mutual match inside one transaction.
 * Throws:
 * - ValidationError (400) for invalid input
 * - NotFoundError (404) for unknown profileId
 * - DuplicateSwipeError (409) if the profile was already swiped
 */
export function recordSwipe(
  db: Database.Database,
  rawInput: unknown
): SwipeResponse {
  const parsed = swipeInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw new ValidationError(
      issue ? `${issue.path.join(".") || "input"}: ${issue.message}` : "Invalid swipe input"
    );
  }

  const { profileId, action } = parsed.data;

  const swipeTx = db.transaction((): SwipeResponse => {
    const profile = db
      .prepare(
        `
        SELECT id, name, age, bio, city, college, interests, photo_url
        FROM profiles
        WHERE id = ?
        `
      )
      .get(profileId) as ProfileRow | undefined;

    if (!profile) {
      throw new NotFoundError("Profile not found");
    }

    const existing = db
      .prepare("SELECT 1 FROM swipes WHERE profile_id = ?")
      .get(profileId);

    if (existing) {
      throw new DuplicateSwipeError("Profile has already been swiped");
    }

    const isMutual =
      action === "like" &&
      Boolean(
        db
          .prepare("SELECT 1 FROM incoming_likes WHERE profile_id = ?")
          .get(profileId)
      );

    try {
      db.prepare(
        `
        INSERT INTO swipes (profile_id, action, matched, created_at)
        VALUES (?, ?, ?, ?)
        `
      ).run(profileId, action, isMutual ? 1 : 0, new Date().toISOString());
    } catch (error) {
      if (
        error instanceof Error &&
        "code" in error &&
        error.code === "SQLITE_CONSTRAINT_UNIQUE"
      ) {
        throw new DuplicateSwipeError("Profile has already been swiped");
      }
      throw error;
    }

    if (isMutual) {
      return {
        matched: true,
        profile: toPublicProfile(profile),
      };
    }

    return { matched: false };
  });

  return swipeTx();
}

/**
 * Returns mutual matches only (profiles the user liked who also liked the user).
 * Ordered newest first, with `isNew: true` on the latest match.
 */
export function getMatches(db: Database.Database): MatchItem[] {
  const rows = db
    .prepare(
      `
      SELECT
        p.id,
        p.name,
        p.age,
        p.bio,
        p.city,
        p.college,
        p.interests,
        p.photo_url,
        s.created_at AS matched_at
      FROM swipes s
      INNER JOIN incoming_likes il ON il.profile_id = s.profile_id
      INNER JOIN profiles p ON p.id = s.profile_id
      WHERE s.action = 'like'
      ORDER BY s.created_at DESC, s.id DESC
      `
    )
    .all() as MatchRow[];

  return rows.map((row, index) => ({
    profile: toPublicProfile(row),
    matchedAt: row.matched_at,
    isNew: index === 0,
  }));
}
