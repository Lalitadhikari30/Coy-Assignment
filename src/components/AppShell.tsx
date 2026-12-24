"use client";

import Link from "next/link";
import { Compass, Home } from "lucide-react";

interface AppShellProps {
  activeTab: "home" | "discover";
  children: React.ReactNode;
}

export function AppShell({ activeTab, children }: AppShellProps) {
  return (
    <div className="min-h-dvh w-full max-w-[430px] mx-auto bg-surface flex flex-col justify-between relative sm:border-x sm:border-outline-variant sm:shadow-[0_0_40px_rgba(20,20,24,0.06)]">
      {children}

      <nav
        aria-label="Primary navigation"
        className="sticky bottom-0 z-30 bg-surface border-t border-ink px-5 py-2 grid grid-cols-2 gap-3"
      >
        <Link
          href="/"
          aria-current={activeTab === "home" ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-1 py-1 transition-colors ${
            activeTab === "home" ? "text-ink" : "text-muted hover:text-ink"
          }`}
        >
          <span
            className={`inline-flex items-center justify-center px-5 py-1 rounded-full transition-all ${
              activeTab === "home"
                ? "bg-hot-pink text-ink border-2 border-ink shadow-pop-pill"
                : "border-2 border-transparent"
            }`}
          >
            <Home
              className="w-[21px] h-[21px]"
              strokeWidth={activeTab === "home" ? 2.4 : 2}
              aria-hidden="true"
            />
          </span>
          <span className="font-display text-[12px] font-bold leading-[14px] tracking-[0.2px]">
            Home
          </span>
        </Link>

        <Link
          href="/discover"
          aria-current={activeTab === "discover" ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-1 py-1 transition-colors ${
            activeTab === "discover" ? "text-ink" : "text-muted hover:text-ink"
          }`}
        >
          <span
            className={`inline-flex items-center justify-center px-5 py-1 rounded-full transition-all ${
              activeTab === "discover"
                ? "bg-hot-pink text-ink border-2 border-ink shadow-pop-pill"
                : "border-2 border-transparent"
            }`}
          >
            <Compass
              className="w-[21px] h-[21px]"
              strokeWidth={activeTab === "discover" ? 2.4 : 2}
              aria-hidden="true"
            />
          </span>
          <span className="font-display text-[12px] font-bold leading-[14px] tracking-[0.2px]">
            Discover
          </span>
        </Link>
      </nav>
    </div>
  );
}
