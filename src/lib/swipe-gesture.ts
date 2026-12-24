import type { SwipeAction } from "./types";

export const SWIPE_THRESHOLD_PX = 100;
export const SWIPE_VELOCITY_THRESHOLD = 500;

/**
 * Resolves a completed horizontal drag gesture to a swipe action.
 *
 * Direction safety invariant:
 * - A negative offset (PASS side) can NEVER resolve to "like", even if the
 *   pointer recoils rightward at release.
 * - A positive offset (LIKE side) can NEVER resolve to "pass", even if the
 *   pointer recoils leftward at release.
 * - Strongly contradictory offset and velocity snap back safely (null).
 */
export function resolveSwipeAction(
  offsetX: number,
  velocityX: number
): SwipeAction | null {
  if (offsetX > 0) {
    const passedDistance =
      offsetX > SWIPE_THRESHOLD_PX && velocityX >= -SWIPE_VELOCITY_THRESHOLD;
    const flickedRight = velocityX > SWIPE_VELOCITY_THRESHOLD;
    return passedDistance || flickedRight ? "like" : null;
  }

  if (offsetX < 0) {
    const passedDistance =
      offsetX < -SWIPE_THRESHOLD_PX && velocityX <= SWIPE_VELOCITY_THRESHOLD;
    const flickedLeft = velocityX < -SWIPE_VELOCITY_THRESHOLD;
    return passedDistance || flickedLeft ? "pass" : null;
  }

  return null;
}
