"use client";

import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type PanInfo,
} from "framer-motion";
import { AlertCircle, Heart, RotateCcw, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { resolveSwipeAction } from "@/lib/swipe-gesture";
import type { PublicProfile, SwipeAction } from "@/lib/types";
import { ProfileCard } from "./ProfileCard";

const EXIT_DISTANCE_PX = 520;

export interface SwipeAttemptResult {
  ok: boolean;
  matchedProfile: PublicProfile | null;
}

interface SwipeDeckProps {
  profiles: PublicProfile[];
  onSwipeRequest: (
    profile: PublicProfile,
    action: SwipeAction
  ) => Promise<SwipeAttemptResult>;
  onSwipeCommitted: (
    profile: PublicProfile,
    action: SwipeAction,
    matchedProfile: PublicProfile | null
  ) => void;
  errorMessage: string | null;
  onDismissError: () => void;
}

export function SwipeDeck({
  profiles,
  onSwipeRequest,
  onSwipeCommitted,
  errorMessage,
  onDismissError,
}: SwipeDeckProps) {
  const activeProfile = profiles[0];
  const nextProfile = profiles[1];

  const [isPending, setIsPending] = useState(false);
  const [lastFailedAction, setLastFailedAction] = useState<SwipeAction | null>(null);
  const lockRef = useRef(false);
  const activeAnimRef = useRef<AnimationPlaybackControls | null>(null);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-14, 14]);
  // Strictly mutually exclusive: LIKE only appears on right drag, PASS only on left drag.
  const likeOpacity = useTransform(x, [12, 110], [0, 1]);
  const passOpacity = useTransform(x, [-110, -12], [1, 0]);
  const nextScale = useTransform(x, [-180, 0, 180], [1, 0.96, 1]);
  const nextOpacity = useTransform(x, [-180, 0, 180], [1, 0.65, 1]);

  // Cancel any in-flight animation and reset drag position before paint on card change.
  useLayoutEffect(() => {
    activeAnimRef.current?.stop();
    activeAnimRef.current = null;
    x.set(0);
    setLastFailedAction(null);
  }, [activeProfile?.id, x]);

  const stopActiveAnimation = () => {
    activeAnimRef.current?.stop();
    activeAnimRef.current = null;
  };

  const snapBack = () => {
    stopActiveAnimation();
    activeAnimRef.current = animate(x, 0, {
      type: "spring",
      stiffness: 420,
      damping: 30,
    });
  };

  const commitSwipe = async (action: SwipeAction) => {
    if (!activeProfile || lockRef.current) return;

    const targetProfile = activeProfile;
    lockRef.current = true;
    setIsPending(true);
    setLastFailedAction(null);
    onDismissError();
    stopActiveAnimation();

    const targetX = action === "like" ? EXIT_DISTANCE_PX : -EXIT_DISTANCE_PX;

    // Start the server request immediately and animate in parallel; only remove
    // the card and show any match modal after this exact request succeeds.
    const requestPromise = onSwipeRequest(targetProfile, action);
    const exitAnim = animate(x, targetX, {
      duration: 0.24,
      ease: [0.2, 0.8, 0.2, 1],
    });
    activeAnimRef.current = exitAnim;

    const result = await requestPromise;

    if (!result.ok) {
      stopActiveAnimation();
      setLastFailedAction(action);
      const restoreAnim = animate(x, 0, {
        type: "spring",
        stiffness: 380,
        damping: 28,
      });
      activeAnimRef.current = restoreAnim;
      await restoreAnim.finished;
      activeAnimRef.current = null;
      lockRef.current = false;
      setIsPending(false);
      return;
    }

    await exitAnim.finished;
    activeAnimRef.current = null;

    // Pass can never produce a match modal.
    onSwipeCommitted(
      targetProfile,
      action,
      action === "like" ? result.matchedProfile : null
    );

    lockRef.current = false;
    setIsPending(false);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (lockRef.current) {
      snapBack();
      return;
    }

    const resolvedAction = resolveSwipeAction(info.offset.x, info.velocity.x);
    if (resolvedAction) {
      void commitSwipe(resolvedAction);
    } else {
      snapBack();
    }
  };

  if (!activeProfile) {
    return null;
  }

  return (
    <div className="flex flex-col justify-center gap-4 w-full">
      {errorMessage && (
        <div
          role="alert"
          className="rounded-[16px] bg-blush-pink border-2 border-ink shadow-pop-pill px-3.5 py-2.5 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-error shrink-0" aria-hidden="true" />
            <p className="font-body text-[13px] leading-[18px] text-ink truncate">
              {errorMessage}
            </p>
          </div>
          {lastFailedAction && (
            <button
              type="button"
              disabled={isPending}
              onClick={() => void commitSwipe(lastFailedAction)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface border border-ink font-display text-[12px] font-bold text-ink shrink-0 cursor-pointer hover:bg-sun-yellow disabled:opacity-50"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              Retry
            </button>
          )}
        </div>
      )}

      <div className="relative w-full">
        {nextProfile && (
          <motion.div
            key={`next-${nextProfile.id}`}
            aria-hidden="true"
            style={{ scale: nextScale, opacity: nextOpacity }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <ProfileCard profile={nextProfile} isTop={false} />
          </motion.div>
        )}

        <motion.div
          key={activeProfile.id}
          drag={isPending ? false : "x"}
          dragElastic={0.85}
          dragMomentum={false}
          style={{ x, rotate, touchAction: "pan-y" }}
          onDragEnd={handleDragEnd}
          whileDrag={{ cursor: "grabbing" }}
          className="relative z-10 cursor-grab will-change-transform"
        >
          <ProfileCard
            profile={activeProfile}
            likeOpacity={likeOpacity}
            passOpacity={passOpacity}
            isTop
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          disabled={isPending}
          aria-label={`Pass on ${activeProfile.name}`}
          onClick={() => void commitSwipe("pass")}
          className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-surface text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer hover:bg-lavender-soft disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <X className="w-5 h-5" strokeWidth={2.6} aria-hidden="true" />
          <span>Pass</span>
        </button>

        <button
          type="button"
          disabled={isPending}
          aria-label={`Like ${activeProfile.name}`}
          onClick={() => void commitSwipe("like")}
          className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-hot-pink text-ink border-2 border-ink shadow-pop-btn font-display text-[15px] font-extrabold leading-[20px] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <Heart className="w-5 h-5 fill-ink" strokeWidth={2.4} aria-hidden="true" />
          <span>Like</span>
        </button>
      </div>
    </div>
  );
}
