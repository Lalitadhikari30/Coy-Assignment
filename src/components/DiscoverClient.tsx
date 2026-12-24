"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  FeedResponse,
  MatchItem,
  MatchesResponse,
  PublicProfile,
  SwipeAction,
  SwipeResponse,
} from "@/lib/types";
import { AppShell } from "./AppShell";
import { HeaderTabs, type DiscoverSection } from "./HeaderTabs";
import { MatchesList } from "./MatchesList";
import { MatchModal } from "./MatchModal";
import {
  EmptyFeedView,
  ErrorView,
  FeedSkeleton,
  MatchesSkeleton,
} from "./StateViews";
import { SwipeDeck, type SwipeAttemptResult } from "./SwipeDeck";

export function DiscoverClient() {
  const [section, setSection] = useState<DiscoverSection>("discover");

  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [feedLoading, setFeedLoading] = useState(true);
  const [feedError, setFeedError] = useState<string | null>(null);

  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [matchesLoading, setMatchesLoading] = useState(true);
  const [matchesError, setMatchesError] = useState<string | null>(null);

  const [swipeError, setSwipeError] = useState<string | null>(null);
  const [matchedProfile, setMatchedProfile] = useState<PublicProfile | null>(null);
  const swipeSeqRef = useRef(0);

  const fetchFeed = useCallback(async () => {
    setFeedLoading(true);
    setFeedError(null);
    try {
      const res = await fetch("/api/feed", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Could not load profiles. Please try again.");
      }
      const data = (await res.json()) as FeedResponse;
      setProfiles(data.profiles);
    } catch (error) {
      setFeedError(
        error instanceof Error
          ? error.message
          : "Could not load profiles. Please try again."
      );
    } finally {
      setFeedLoading(false);
    }
  }, []);

  const fetchMatches = useCallback(async () => {
    setMatchesLoading(true);
    setMatchesError(null);
    try {
      const res = await fetch("/api/matches", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Could not load your matches. Please try again.");
      }
      const data = (await res.json()) as MatchesResponse;
      setMatches(data.matches);
    } catch (error) {
      setMatchesError(
        error instanceof Error
          ? error.message
          : "Could not load your matches. Please try again."
      );
    } finally {
      setMatchesLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFeed();
    void fetchMatches();
  }, [fetchFeed, fetchMatches]);

  const handleSectionChange = (next: DiscoverSection) => {
    setSection(next);
    if (next === "matches") {
      void fetchMatches();
    }
  };

  const handleSwipeRequest = async (
    profile: PublicProfile,
    action: SwipeAction
  ): Promise<SwipeAttemptResult> => {
    const requestSeq = ++swipeSeqRef.current;
    setSwipeError(null);
    try {
      const res = await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: profile.id, action }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Could not save your swipe. Please try again.");
      }

      const data = (await res.json()) as SwipeResponse;

      // Ignore any stale response if a newer swipe has already started.
      if (requestSeq !== swipeSeqRef.current) {
        return { ok: false, matchedProfile: null };
      }

      return {
        ok: true,
        matchedProfile:
          action === "like" && data.matched ? data.profile : null,
      };
    } catch (error) {
      if (requestSeq === swipeSeqRef.current) {
        setSwipeError(
          error instanceof Error
            ? error.message
            : "Could not save your swipe. Please try again."
        );
      }
      return { ok: false, matchedProfile: null };
    }
  };

  const handleSwipeCommitted = (
    profile: PublicProfile,
    action: SwipeAction,
    newMatch: PublicProfile | null
  ) => {
    setProfiles((prev) => prev.filter((item) => item.id !== profile.id));

    if (action === "like" && newMatch) {
      setMatchedProfile(newMatch);
      void fetchMatches();
    }
  };

  const handleKeepSwiping = () => {
    setMatchedProfile(null);
  };

  const handleViewMatches = () => {
    setMatchedProfile(null);
    setSection("matches");
    void fetchMatches();
  };

  return (
    <AppShell activeTab="discover">
      <HeaderTabs
        activeSection={section}
        onChangeSection={handleSectionChange}
        showTabs
      />

      <main
        className={`flex-1 px-5 pb-5 flex flex-col ${
          section === "discover" ? "justify-center" : "justify-start"
        }`}
      >
        {section === "discover" ? (
          feedLoading ? (
            <FeedSkeleton />
          ) : feedError ? (
            <ErrorView message={feedError} onRetry={() => void fetchFeed()} />
          ) : profiles.length === 0 ? (
            <EmptyFeedView onViewMatches={handleViewMatches} />
          ) : (
            <SwipeDeck
              profiles={profiles}
              onSwipeRequest={handleSwipeRequest}
              onSwipeCommitted={handleSwipeCommitted}
              errorMessage={swipeError}
              onDismissError={() => setSwipeError(null)}
            />
          )
        ) : matchesLoading ? (
          <MatchesSkeleton />
        ) : matchesError ? (
          <div className="my-auto">
            <ErrorView
              message={matchesError}
              onRetry={() => void fetchMatches()}
            />
          </div>
        ) : (
          <MatchesList
            matches={matches}
            onGoToDiscover={() => setSection("discover")}
          />
        )}
      </main>

      <MatchModal
        profile={matchedProfile}
        onKeepSwiping={handleKeepSwiping}
        onViewMatches={handleViewMatches}
      />
    </AppShell>
  );
}
