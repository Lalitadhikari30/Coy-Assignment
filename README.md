# coy-discover

A swipe-based **Discover** feature for **Coy**, a private crush-matching app. Built as a clean, self-contained full-stack Next.js app with SQLite persistence, transactional matching, smooth drag interactions, and strict privacy around incoming likes.

> Assumes a single logged-in user (no authentication required).

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (tokens from Coy's light neo-pop design system)
- **Database:** SQLite via `better-sqlite3`
- **Motion:** Framer Motion (drag physics, directional stamps, match celebration)
- **Icons:** Lucide React
- **Validation:** Zod
- **Tests:** Vitest (in-memory SQLite)

## Setup & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and switch to the **Discover** tab.

**Zero manual DB setup required:** the SQLite file (`data/coy.db`) is automatically created and seeded with 36 fictional adult profiles (and 10 incoming likes) on first run.

### Production Build

```bash
npm run build
npm run start
```

Both `GET /api/feed` and `GET /api/matches` are marked `export const dynamic = "force-dynamic"` and send `Cache-Control: no-store`, so production builds never serve stale cached feeds or matches.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Run the production server |
| `npm test` | Run the Vitest test suite (`src/tests/matching.test.ts`) |
| `npm run db:seed` | Idempotently seed profiles and incoming likes (**never wipes swipes**) |
| `npm run db:reset` | Wipe `swipes`, `incoming_likes`, and `profiles`, then re-seed fresh data |
| `npm run avatars:generate` | Regenerate the 37 local SVG avatars in `public/avatars/` |

## API Endpoints

### `GET /api/feed`
Returns only profiles the user has not yet swiped on, ordered neutrally (`sort_order ASC, id ASC`).

```json
{
  "profiles": [
    {
      "id": "p01",
      "name": "Ananya",
      "age": 21,
      "bio": "Film photography, matcha walks, and late-night diner pancakes.",
      "city": "Delhi",
      "college": "Delhi University",
      "interests": ["Film", "Matcha", "Indie gigs", "Thrift"],
      "photoUrl": "/avatars/p01.svg"
    }
  ]
}
```

### `POST /api/swipe`
Records a swipe and checks for a mutual match inside a **single SQLite transaction**.

**Request body:**
```json
{ "profileId": "p02", "action": "like" }
```

**Responses:**
- `200 OK` (no match): `{ "matched": false }`
- `200 OK` (mutual match): `{ "matched": true, "profile": { ...PublicProfile } }`
- `400 Bad Request`: Invalid JSON, missing `profileId`, or `action` not in `["like", "pass"]`
- `404 Not Found`: Unknown `profileId`
- `409 Conflict`: Profile has already been swiped (`swipes.profile_id` is `UNIQUE`)

### `GET /api/matches`
Returns mutual likes only (`swipes.action = 'like'` joined with `incoming_likes`), ordered newest first. `isNew` is `true` only for the most recent match.

```json
{
  "matches": [
    {
      "profile": { "...": "PublicProfile" },
      "matchedAt": "2026-12-24T08:00:00.000Z",
      "isNew": true
    }
  ]
}
```

## Database Schema

- **`profiles`**: `id` (PK), `name`, `age` (`CHECK >= 18`), `bio`, `city`, `college`, `interests` (JSON string), `photo_url`, `sort_order`.
- **`incoming_likes`**: `profile_id` (PK, FK → `profiles.id`). Server-private table of profiles who have already liked the user.
- **`swipes`**: `id` (PK AUTOINCREMENT), `profile_id` (**UNIQUE**, FK → `profiles.id`), `action` (`'like' | 'pass'`), `matched` (`0 | 1`), `created_at`.

Swipes and matches persist across page reloads and server restarts. Running `npm run db:seed` uses `INSERT OR IGNORE` so it never wipes existing swipes.

> **Demo note:** In `src/db/seed-data.ts`, 2 of the first 5 feed profiles (`p02` Rohan and `p04` Kabir) are included in the 10 seeded `incoming_likes` so reviewers can easily trigger a match during testing. This arrangement exists **only in the seed data** — the feed query never reads or sorts by `incoming_likes`.

## Privacy Approach

Coy's core promise is that nobody knows who liked them unless the feeling is mutual:

1. **Zero incoming-like exposure:** `GET /api/feed` projects an explicit allowlist of public profile fields (`id`, `name`, `age`, `bio`, `city`, `college`, `interests`, `photoUrl`). There are no booleans, counts, flags, or hints anywhere in API responses.
2. **Like-independent feed order:** `getFeed()` queries only `profiles` and `swipes` — it never joins, filters, or sorts by `incoming_likes`. Tests verify feed order is identical even if `incoming_likes` is emptied.
3. **Pass-on-liker stays silent:** Passing on someone who liked you records a normal pass and returns `{ matched: false }`. They disappear from the feed and never appear in Matches.
4. **Server-only seed data:** `src/db/seed-data.ts` is guarded against client imports and is never bundled into `.next/static`.
5. **Local assets:** All 36 profile portraits plus the user avatar are locally stored SVG files under `public/avatars/` — no hotlinking or external tracking requests.

## Design & Architecture Decisions

- **Separated layers:** Database connection/schema (`src/db/`), matching service (`src/lib/matching.ts`), API route handlers (`src/app/api/`), and React UI (`src/components/`) are cleanly decoupled and easy to read.
- **Transactional & race-safe swipes:** `recordSwipe()` wraps the existence check, duplicate check, mutual-like lookup, and insert in a single `better-sqlite3` transaction backed by a `UNIQUE` constraint on `swipes.profile_id`. On the client, `SwipeDeck` locks drag gestures and buttons while a request is pending, and smoothly restores the card with a `Retry` button if the request fails.
- **Directional drag feedback:** `LIKE` opacity is mapped strictly to positive drag distance (`x > 12px`) and `PASS` strictly to negative drag distance (`x < -12px`), so only one stamp can ever appear at a time.
- **Mobile-first neo-pop shell:** Full-width on phones and centered `max-w-[430px]` column on desktop with Coy's white surfaces, `#141418` ink outlines, hard offset shadows, `Nunito` + `Commissioner` fonts, and no chat features on the match screen.
- **Local SVG portraits:** Stylized, palette-matched SVG portraits keep the repository lightweight, work fully offline, and avoid third-party image URLs.

## Tests

`src/tests/matching.test.ts` runs against a fresh in-memory SQLite database per test and covers:

- Auto-seeding 36 profiles, 10 incoming likes, and 2+ likers in the first 5 seed slots
- Mutual like returns `{ matched: true, profile }` and appears in matches
- Non-mutual like returns `{ matched: false }`
- Passing on a liker returns `{ matched: false }`, creates no match, and removes them from the feed
- Duplicate swipe throws `409 DuplicateSwipeError`
- Invalid input throws `400 ValidationError`
- Unknown profile throws `404 NotFoundError`
- Previously swiped profiles never return in the feed
- Feed contains no incoming-like fields or hints and order is unchanged when `incoming_likes` is emptied
- Only the latest mutual match has `isNew: true`
- Re-running `seedDatabase` preserves existing swipes
