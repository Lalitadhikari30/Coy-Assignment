export type SwipeAction = "like" | "pass";

/**
 * Public profile shape safe to return to the client.
 * Intentionally excludes any information about incoming likes.
 */
export interface PublicProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  city: string;
  college: string;
  interests: string[];
  photoUrl: string;
}

/**
 * Mutual match item returned by GET /api/matches.
 */
export interface MatchItem {
  profile: PublicProfile;
  matchedAt: string;
  isNew: boolean;
}

export interface FeedResponse {
  profiles: PublicProfile[];
}

export interface MatchesResponse {
  matches: MatchItem[];
}

export type SwipeResponse =
  | { matched: false }
  | { matched: true; profile: PublicProfile };
