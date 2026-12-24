"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { PublicProfile } from "@/lib/types";

interface MatchModalProps {
  profile: PublicProfile | null;
  onKeepSwiping: () => void;
  onViewMatches: () => void;
}

export function MatchModal({
  profile,
  onKeepSwiping,
  onViewMatches,
}: MatchModalProps) {
  return (
    <AnimatePresence>
      {profile && (
        <motion.div
          key="match-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="match-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-center bg-surface-low/90 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
            className="w-full max-w-[430px] min-h-dvh bg-surface flex flex-col justify-between px-5 py-6 relative overflow-hidden sm:border-x sm:border-outline-variant"
          >
            {/* Playful geometric confetti accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 left-6 w-5 h-5 rounded-full bg-sun-yellow border-2 border-ink"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-24 right-8 w-6 h-6 rounded-[8px] bg-lavender border-2 border-ink rotate-12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-44 left-8 w-4 h-4 rounded-[6px] bg-blush-pink border-2 border-ink -rotate-12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-52 right-6 w-5 h-5 rounded-full bg-sun-yellow border-2 border-ink"
            />

            <header className="flex items-center justify-center pt-2">
              <span className="font-display text-[26px] font-extrabold leading-[32px] tracking-[-0.25px] text-ink inline-flex items-baseline">
                <span>coy</span>
                <span className="text-hot-pink">.</span>
              </span>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-5">
              {/* Overlapping dual portraits */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  initial={{ x: -24, rotate: -14, opacity: 0 }}
                  animate={{ x: 0, rotate: -6, opacity: 1 }}
                  transition={{ delay: 0.08, type: "spring", stiffness: 300, damping: 20 }}
                  className="w-32 h-32 rounded-full border-2 border-ink shadow-pop-card overflow-hidden bg-lavender -mr-4 z-10"
                >
                  <img
                    src="/avatars/me.svg"
                    alt="Your profile"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ x: 24, rotate: 14, opacity: 0 }}
                  animate={{ x: 0, rotate: 6, opacity: 1 }}
                  transition={{ delay: 0.08, type: "spring", stiffness: 300, damping: 20 }}
                  className="w-32 h-32 rounded-full border-2 border-ink shadow-pop-card overflow-hidden bg-sun-yellow -ml-4 z-10"
                >
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name}'s profile`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 420, damping: 16 }}
                  className="absolute z-20 w-12 h-12 rounded-full bg-hot-pink text-ink border-2 border-ink shadow-pop-btn flex items-center justify-center"
                >
                  <Heart className="w-6 h-6 fill-ink" strokeWidth={2.2} aria-hidden="true" />
                </motion.div>
              </div>

              <div className="flex flex-col items-center gap-3 max-w-xs">
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-sun-yellow text-ink border-2 border-ink shadow-pop-pill font-display text-[13px] font-bold leading-[18px]">
                  Mutual crush
                </span>

                <h2
                  id="match-title"
                  className="font-display text-[32px] font-black leading-[36px] tracking-[-0.5px] text-ink"
                >
                  It&apos;s a match!
                </h2>

                <p className="font-body text-[16px] leading-[24px] text-muted">
                  You and {profile.name} both liked each other.
                </p>
              </div>
            </main>

            <footer className="flex flex-col gap-3 pb-2">
              <button
                type="button"
                onClick={onKeepSwiping}
                className="btn-press w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-hot-pink text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer"
              >
                Keep swiping
              </button>
              <button
                type="button"
                onClick={onViewMatches}
                className="btn-press w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-surface text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer hover:bg-lavender-soft"
              >
                View matches
              </button>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
