import { describe, expect, it } from "vitest";
import {
  computeBreathingPhase,
  computeRestTimerSnapshot,
  formatCountdown,
} from "@/modules/session/domain/timer-engine";

describe("timer engine", () => {
  it("formats countdown seconds as MM:SS and clamps negative values to 00:00", () => {
    expect(formatCountdown(90)).toBe("01:30");
    expect(formatCountdown(75)).toBe("01:15");
    expect(formatCountdown(5)).toBe("00:05");
    expect(formatCountdown(0)).toBe("00:00");
    expect(formatCountdown(-4)).toBe("00:00");
  });

  it("computes remaining seconds, progress ratio and completion from timestamps", () => {
    const start = 1_000_000;
    const mid = computeRestTimerSnapshot(start, 60, start + 15_000);
    expect(mid.remainingSeconds).toBe(45);
    expect(mid.progressRatio).toBeCloseTo(0.25, 4);
    expect(mid.isComplete).toBe(false);

    const end = computeRestTimerSnapshot(start, 60, start + 62_000);
    expect(end.remainingSeconds).toBe(0);
    expect(end.progressRatio).toBe(1);
    expect(end.isComplete).toBe(true);
  });

  it("cycles deterministic 6-second breathing guidance without breath holding", () => {
    const inhale = computeBreathingPhase(1.2);
    expect(inhale.phase).toBe("inhale");
    expect(inhale.label).toBe("Inhala despacio al bajar");

    const transition = computeBreathingPhase(3.4);
    expect(transition.phase).toBe("transition");
    expect(transition.label).toContain("sin contener");

    const exhale = computeBreathingPhase(4.8);
    expect(exhale.phase).toBe("exhale");
    expect(exhale.label).toBe("Exhala fluido al empujar");
  });
});
