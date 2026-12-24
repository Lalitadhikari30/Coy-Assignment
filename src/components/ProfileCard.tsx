"use client";

import { motion, type MotionValue } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import type { PublicProfile } from "@/lib/types";

interface ProfileCardProps {
  profile: PublicProfile;
  likeOpacity?: MotionValue<number>;
  passOpacity?: MotionValue<number>;
  isTop?: boolean;
}

export function ProfileCard({
  profile,
  likeOpacity,
  passOpacity,
  isTop = true,
}: ProfileCardProps) {
  return (
    <article
      className={`w-full rounded-[24px] bg-surface text-ink border-2 border-ink shadow-pop-card overflow-hidden select-none ${
        isTop ? "" : "pointer-events-none"
      }`}
    >
      <div className="p-3 pb-0">
        <div className="w-full aspect-[4/4.2] rounded-[16px] bg-lavender overflow-hidden border border-ink relative">
          <img
            src={profile.photoUrl}
            alt={`${profile.name}, ${profile.age}`}
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
          />

          {isTop && likeOpacity && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: likeOpacity }}
              className="pointer-events-none absolute top-4 left-4 px-4 py-1.5 rounded-[14px] bg-hot-pink text-ink border-2 border-ink shadow-pop-btn -rotate-12"
            >
              <span className="font-display text-[18px] font-black tracking-wider">
                LIKE
              </span>
            </motion.div>
          )}

          {isTop && passOpacity && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: passOpacity }}
              className="pointer-events-none absolute top-4 right-4 px-4 py-1.5 rounded-[14px] bg-sun-yellow text-ink border-2 border-ink shadow-pop-btn rotate-12"
            >
              <span className="font-display text-[18px] font-black tracking-wider">
                PASS
              </span>
            </motion.div>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h1 className="font-display text-[22px] font-extrabold leading-[28px] tracking-[-0.2px] text-ink truncate">
              {profile.name}, {profile.age}
            </h1>
            <p className="inline-flex items-center gap-1 font-body text-[12px] font-medium text-muted mt-0.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{profile.city}</span>
            </p>
          </div>

          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sun-yellow text-ink border border-ink font-display text-[12px] font-bold leading-[14px] tracking-[0.2px] shrink-0 max-w-[165px]">
            <GraduationCap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{profile.college}</span>
          </span>
        </div>

        <p className="font-body text-[14px] leading-[20px] text-ink">
          {profile.bio}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {profile.interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center px-3 py-1 rounded-full bg-lavender text-ink font-display text-[12px] font-bold leading-[14px] tracking-[0.2px]"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
