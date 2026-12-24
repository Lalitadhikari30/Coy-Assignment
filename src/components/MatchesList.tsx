"use client";

import { Heart } from "lucide-react";
import type { MatchItem } from "@/lib/types";

interface MatchesListProps {
  matches: MatchItem[];
  onGoToDiscover: () => void;
}

export function MatchesList({ matches, onGoToDiscover }: MatchesListProps) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between pt-2">
        <h1 className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.25px] text-ink">
          Your matches
        </h1>
        <span className="px-3 py-1 rounded-full bg-surface-container text-muted font-display text-[12px] font-bold leading-[14px] tabular-nums">
          {matches.length}
        </span>
      </div>

      {matches.length === 0 ? (
        <article className="w-full rounded-[24px] bg-lavender-soft text-ink border-2 border-ink shadow-pop-card p-6 flex flex-col items-center text-center gap-4 mt-4">
          <div className="w-16 h-16 rounded-full bg-blush-pink text-ink border-2 border-ink shadow-pop-btn flex items-center justify-center">
            <Heart className="w-7 h-7" strokeWidth={2.2} aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-[22px] font-extrabold leading-[28px] text-ink">
              No matches yet
            </h2>
            <p className="font-body text-[14px] leading-[20px] text-muted">
              When you and someone both like each other, they&apos;ll show up right here.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToDiscover}
            className="btn-press w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-hot-pink text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer"
          >
            Back to Discover
          </button>
        </article>
      ) : (
        <ul className="flex flex-col gap-3">
          {matches.map((item) => (
            <li
              key={item.profile.id}
              className="rounded-[16px] bg-lavender-soft hover:bg-lavender p-4 flex items-center gap-3 transition-colors"
            >
              <img
                src={item.profile.photoUrl}
                alt={item.profile.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-ink shrink-0 bg-surface"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[16px] font-bold leading-[22px] text-ink truncate">
                    {item.profile.name}, {item.profile.age}
                  </h2>
                  {item.isNew && (
                    <span className="px-2.5 py-0.5 rounded-full bg-sun-yellow text-ink border border-ink font-display text-[12px] font-bold leading-[14px] shrink-0">
                      New
                    </span>
                  )}
                </div>
                <p className="font-body text-[12px] font-medium leading-[16px] text-muted truncate">
                  {item.profile.college}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
