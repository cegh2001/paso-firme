export type BreathingPhase = "inhale" | "transition" | "exhale";

export interface RestTimerSnapshot {
  remainingSeconds: number;
  progressRatio: number;
  isComplete: boolean;
}

export interface BreathingSnapshot {
  phase: BreathingPhase;
  label: string;
  cycleProgress: number;
}

const BREATHING_CYCLE_SECONDS = 6;

export function formatCountdown(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function computeRestTimerSnapshot(
  startedAtMs: number,
  durationSeconds: number,
  nowMs: number
): RestTimerSnapshot {
  const safeDuration = Math.max(1, durationSeconds);
  const elapsedSeconds = Math.max(0, (nowMs - startedAtMs) / 1000);
  const remainingSeconds = Math.max(0, Math.ceil(safeDuration - elapsedSeconds));
  const progressRatio = Math.min(1, elapsedSeconds / safeDuration);

  return {
    remainingSeconds,
    progressRatio,
    isComplete: remainingSeconds === 0,
  };
}

export function computeBreathingPhase(elapsedSeconds: number): BreathingSnapshot {
  const normalized =
    ((elapsedSeconds % BREATHING_CYCLE_SECONDS) + BREATHING_CYCLE_SECONDS) %
    BREATHING_CYCLE_SECONDS;

  if (normalized < 3) {
    return {
      phase: "inhale",
      label: "Inhala despacio al bajar",
      cycleProgress: normalized / 3,
    };
  }

  if (normalized < 4) {
    return {
      phase: "transition",
      label: "Transición suave sin contener el aire",
      cycleProgress: normalized - 3,
    };
  }

  return {
    phase: "exhale",
    label: "Exhala fluido al empujar",
    cycleProgress: (normalized - 4) / 2,
  };
}
