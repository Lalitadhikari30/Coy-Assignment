"use client";

import { AlertCircle, Sparkles } from "lucide-react";

export function FeedSkeleton() {
  return (
    <div className="flex flex-col gap-4 w-full" aria-busy="true" aria-label="Loading profiles">
      <div className="w-full rounded-[24px] bg-surface border-2 border-ink shadow-pop-card overflow-hidden animate-pulse">
        <div className="p-3 pb-0">
          <div className="w-full aspect-[4/4.2] rounded-[16px] bg-lavender-soft border border-ink/20" />
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="h-6 w-32 rounded-full bg-surface-container" />
            <div className="h-6 w-28 rounded-full bg-sun-yellow/50" />
          </div>
          <div className="h-4 w-full rounded-full bg-surface-container" />
          <div className="h-4 w-3/4 rounded-full bg-surface-container" />
          <div className="flex gap-2">
            <div className="h-6 w-14 rounded-full bg-lavender/70" />
            <div className="h-6 w-16 rounded-full bg-lavender/70" />
            <div className="h-6 w-20 rounded-full bg-lavender/70" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1 animate-pulse">
        <div className="h-12 rounded-full bg-surface-container border-2 border-ink/20" />
        <div className="h-12 rounded-full bg-blush-pink border-2 border-ink/20" />
      </div>
    </div>
  );
}

export function MatchesSkeleton() {
  return (
    <div className="flex flex-col gap-3 w-full pt-2 animate-pulse" aria-busy="true" aria-label="Loading matches">
      <div className="flex items-center justify-between mb-1">
        <div className="h-7 w-40 rounded-full bg-surface-container" />
        <div className="h-6 w-8 rounded-full bg-surface-container" />
      </div>
      {[0, 1, 2].map((key) => (
        <div
          key={key}
          className="rounded-[16px] bg-lavender-soft p-4 flex items-center gap-3"
        >
          <div className="w-14 h-14 rounded-full bg-lavender shrink-0" />
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 w-28 rounded-full bg-surface" />
            <div className="h-3 w-20 rounded-full bg-surface" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface EmptyFeedViewProps {
  onViewMatches: () => void;
}

export function EmptyFeedView({ onViewMatches }: EmptyFeedViewProps) {
  return (
    <article className="w-full rounded-[24px] bg-lavender-soft text-ink border-2 border-ink shadow-pop-card p-6 flex flex-col items-center text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-sun-yellow text-ink border-2 border-ink shadow-pop-btn flex items-center justify-center">
        <Sparkles className="w-8 h-8" strokeWidth={2.2} aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="font-display text-[22px] font-extrabold leading-[28px] tracking-[-0.2px] text-ink">
          No profiles left
        </h1>
        <p className="font-body text-[14px] leading-[20px] text-muted">
          You&apos;ve seen everyone for now. Check your matches.
        </p>
      </div>

      <button
        type="button"
        onClick={onViewMatches}
        className="btn-press w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-hot-pink text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer mt-1"
      >
        View matches
      </button>
    </article>
  );
}

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <article
      role="alert"
      className="w-full rounded-[24px] bg-blush-pink text-ink border-2 border-ink shadow-pop-card p-6 flex flex-col items-center text-center gap-4"
    >
      <div className="w-14 h-14 rounded-full bg-surface text-error border-2 border-ink shadow-pop-btn flex items-center justify-center">
        <AlertCircle className="w-7 h-7" strokeWidth={2.2} aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-[22px] font-extrabold leading-[28px] text-ink">
          Something went wrong
        </h1>
        <p className="font-body text-[14px] leading-[20px] text-ink/80">
          {message}
        </p>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="btn-press w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-hot-pink text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer"
      >
        Retry
      </button>
    </article>
  );
}
