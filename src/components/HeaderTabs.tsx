"use client";

import Link from "next/link";

export type DiscoverSection = "discover" | "matches";

interface HeaderTabsProps {
  activeSection?: DiscoverSection;
  onChangeSection?: (section: DiscoverSection) => void;
  showTabs?: boolean;
}

export function HeaderTabs({
  activeSection = "discover",
  onChangeSection,
  showTabs = true,
}: HeaderTabsProps) {
  return (
    <header className="px-5 pt-4 pb-3 flex items-center justify-between gap-3">
      <Link
        href="/"
        className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.25px] text-ink inline-flex items-baseline"
      >
        <span>coy</span>
        <span className="text-hot-pink">.</span>
      </Link>

      {showTabs && onChangeSection && (
        <div
          role="tablist"
          aria-label="Discovery sections"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container"
        >
          <button
            type="button"
            role="tab"
            id="tab-discover"
            aria-selected={activeSection === "discover"}
            onClick={() => onChangeSection("discover")}
            className={`px-4 py-1.5 rounded-full font-display text-[13px] font-bold leading-[18px] tracking-[0.1px] cursor-pointer transition-all ${
              activeSection === "discover"
                ? "bg-blush-pink text-ink border-2 border-ink shadow-pop-pill"
                : "bg-transparent text-muted hover:text-ink border-2 border-transparent"
            }`}
          >
            Discover
          </button>
          <button
            type="button"
            role="tab"
            id="tab-matches"
            aria-selected={activeSection === "matches"}
            onClick={() => onChangeSection("matches")}
            className={`px-4 py-1.5 rounded-full font-display text-[13px] font-bold leading-[18px] tracking-[0.1px] cursor-pointer transition-all ${
              activeSection === "matches"
                ? "bg-blush-pink text-ink border-2 border-ink shadow-pop-pill"
                : "bg-transparent text-muted hover:text-ink border-2 border-transparent"
            }`}
          >
            Matches
          </button>
        </div>
      )}
    </header>
  );
}
