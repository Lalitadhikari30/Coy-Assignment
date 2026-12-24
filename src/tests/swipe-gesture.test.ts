import { describe, expect, it } from "vitest";
import { resolveSwipeAction } from "@/lib/swipe-gesture";

describe("resolveSwipeAction", () => {
  it("never flips a left drag (PASS) into a like on rightward release recoil", () => {
    expect(resolveSwipeAction(-140, 550)).toBeNull();
    expect(resolveSwipeAction(-40, 520)).toBeNull();
    expect(resolveSwipeAction(-110, 900)).toBeNull();
  });

  it("never flips a right drag (LIKE) into a pass on leftward release recoil", () => {
    expect(resolveSwipeAction(140, -550)).toBeNull();
    expect(resolveSwipeAction(40, -520)).toBeNull();
    expect(resolveSwipeAction(110, -900)).toBeNull();
  });

  it("resolves consecutive left drags cleanly to pass", () => {
    expect(resolveSwipeAction(-130, 0)).toBe("pass");
    expect(resolveSwipeAction(-125, -400)).toBe("pass");
    expect(resolveSwipeAction(-140, 20)).toBe("pass");
    expect(resolveSwipeAction(-30, -650)).toBe("pass");
  });

  it("resolves right drags cleanly to like", () => {
    expect(resolveSwipeAction(130, 0)).toBe("like");
    expect(resolveSwipeAction(125, 400)).toBe("like");
    expect(resolveSwipeAction(140, -20)).toBe("like");
    expect(resolveSwipeAction(30, 650)).toBe("like");
  });

  it("snaps back when offset is zero or within threshold without flick velocity", () => {
    expect(resolveSwipeAction(0, 800)).toBeNull();
    expect(resolveSwipeAction(0, -800)).toBeNull();
    expect(resolveSwipeAction(50, 100)).toBeNull();
    expect(resolveSwipeAction(-50, -100)).toBeNull();
  });
});
