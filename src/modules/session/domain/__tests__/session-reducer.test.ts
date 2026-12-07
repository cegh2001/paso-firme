import { describe, expect, it } from "vitest";
import {
  buildSessionSummaryRecord,
  createInitialSessionState,
  sessionReducer,
} from "@/modules/session/domain/session-reducer";
import type { ClockPort } from "@/modules/session/ports/clock-port";

const fixedClock: ClockPort = {
  now: () => 1_765_000_000_000,
  todayIso: () => "2026-12-06",
};

describe("session reducer", () => {
  it("initializes with home stage, zero indices, and phase prescription based on prior session count", () => {
    const stateWeek1 = createInitialSessionState(2);
    expect(stateWeek1.stage).toBe("home");
    expect(stateWeek1.activeWarmupIndex).toBe(0);
    expect(stateWeek1.activeCooldownIndex).toBe(0);
    expect(stateWeek1.prescription.sets).toBe(2);
    expect(stateWeek1.activeExerciseIndex).toBe(0);
    expect(stateWeek1.exerciseLogs["chair-squat"].weightKg).toBe(0);
    expect(stateWeek1.exerciseLogs["seated-shoulder-press"].weightKg).toBe(2);

    const stateWeek3 = createInitialSessionState(6);
    expect(stateWeek3.prescription.sets).toBe(3);
  });

  it("manages guided stage transitions, warmup/cooldown steps, and clears rest timer on exercise switch", () => {
    let state = createInitialSessionState(0);

    state = sessionReducer(state, { type: "SET_STAGE", stage: "warmup" });
    expect(state.stage).toBe("warmup");

    state = sessionReducer(state, {
      type: "COMPLETE_WARMUP_STEP",
      warmupId: "neck-shoulders",
    });
    state = sessionReducer(state, {
      type: "COMPLETE_WARMUP_STEP",
      warmupId: "neck-shoulders",
    });
    expect(state.completedWarmupIds).toEqual(["neck-shoulders"]);

    state = sessionReducer(state, { type: "SELECT_WARMUP", index: 10 });
    expect(state.activeWarmupIndex).toBe(3);

    state = sessionReducer(state, { type: "SET_STAGE", stage: "exercises" });
    expect(state.stage).toBe("exercises");

    state = sessionReducer(state, {
      type: "COMPLETE_SET",
      exerciseId: "chair-squat",
      nowMs: 100_000,
    });
    expect(state.restTimer?.isRunning).toBe(true);

    state = sessionReducer(state, { type: "SELECT_EXERCISE", index: 1 });
    expect(state.activeExerciseIndex).toBe(1);
    expect(state.restTimer).toBeNull();

    state = sessionReducer(state, { type: "SET_STAGE", stage: "cooldown" });
    expect(state.stage).toBe("cooldown");

    state = sessionReducer(state, {
      type: "COMPLETE_COOLDOWN_STEP",
      cooldownId: "seated-hamstring",
    });
    state = sessionReducer(state, { type: "SELECT_COOLDOWN", index: 99 });
    expect(state.completedCooldownIds).toEqual(["seated-hamstring"]);
    expect(state.activeCooldownIndex).toBe(2);

    state = sessionReducer(state, {
      type: "RESET_SESSION",
      completedSessionsCount: 1,
    });
    expect(state.stage).toBe("home");
    expect(state.activeWarmupIndex).toBe(0);
    expect(state.activeCooldownIndex).toBe(0);
  });

  it("updates post-session glucose and foot inspection flags", () => {
    let state = createInitialSessionState(0);
    state = sessionReducer(state, {
      type: "SET_POST_GLUCOSE",
      mgDl: 124,
    });
    state = sessionReducer(state, {
      type: "TOGGLE_FEET_CHECKED_AFTER",
    });

    expect(state.postGlucoseMgDl).toBe(124);
    expect(state.feetCheckedAfter).toBe(true);
  });

  it("changes variant, adjusts dumbbell weight in 0.5 kg bounds, and starts rest timer on set completion", () => {
    let state = createInitialSessionState(0);

    state = sessionReducer(state, {
      type: "SELECT_EXERCISE",
      index: 3, // chest-press
    });
    expect(state.activeExerciseIndex).toBe(3);

    state = sessionReducer(state, {
      type: "SET_EXERCISE_VARIANT",
      exerciseId: "chest-press",
      variantId: "floor-press",
    });
    expect(state.exerciseLogs["chest-press"].variantId).toBe("floor-press");

    state = sessionReducer(state, {
      type: "ADJUST_WEIGHT",
      exerciseId: "chest-press",
      deltaKg: -5, // clamps at 0
    });
    expect(state.exerciseLogs["chest-press"].weightKg).toBe(0);

    state = sessionReducer(state, {
      type: "ADJUST_WEIGHT",
      exerciseId: "chest-press",
      deltaKg: 2.5,
    });
    expect(state.exerciseLogs["chest-press"].weightKg).toBe(2.5);

    state = sessionReducer(state, {
      type: "COMPLETE_SET",
      exerciseId: "chest-press",
      nowMs: 500_000,
    });
    expect(state.exerciseLogs["chest-press"].completedSets).toBe(1);
    expect(state.restTimer).toEqual({
      startedAtMs: 500_000,
      durationSeconds: 75,
      isRunning: true,
      pausedRemainingSeconds: null,
    });
  });

  it("builds a complete SessionSummaryRecord using ClockPort", () => {
    let state = createInitialSessionState(0);
    state = sessionReducer(state, {
      type: "TOGGLE_WARMUP",
      warmupId: "neck-shoulders",
    });
    state = sessionReducer(state, {
      type: "COMPLETE_SET",
      exerciseId: "chair-squat",
      nowMs: fixedClock.now(),
    });
    state = sessionReducer(state, {
      type: "SET_POST_GLUCOSE",
      mgDl: 118,
    });
    state = sessionReducer(state, {
      type: "TOGGLE_FEET_CHECKED_AFTER",
    });

    const record = buildSessionSummaryRecord(state, fixedClock);
    expect(record.dateIso).toBe("2026-12-06");
    expect(record.phaseLabel).toBe("Semanas 1 y 2");
    expect(record.feetCheckedAfter).toBe(true);
    expect(record.postGlucoseMgDl).toBe(118);
    expect(record.completedWarmupIds).toEqual(["neck-shoulders"]);
    expect(record.exercises[0].completedSets).toBe(1);
  });
});
