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
  it("initializes with phase prescription based on prior session count", () => {
    const stateWeek1 = createInitialSessionState(2);
    expect(stateWeek1.prescription.sets).toBe(2);
    expect(stateWeek1.activeExerciseIndex).toBe(0);
    expect(stateWeek1.exerciseLogs["chair-squat"].weightKg).toBe(0);
    expect(stateWeek1.exerciseLogs["seated-shoulder-press"].weightKg).toBe(2);

    const stateWeek3 = createInitialSessionState(6);
    expect(stateWeek3.prescription.sets).toBe(3);
  });

  it("updates safety checklist, glucose readings and foot inspection flags", () => {
    let state = createInitialSessionState(0);
    state = sessionReducer(state, {
      type: "TOGGLE_SAFETY_CHECK",
      checkId: "footwear-and-feet",
    });
    state = sessionReducer(state, {
      type: "SET_PRE_GLUCOSE",
      mgDl: 124,
    });
    state = sessionReducer(state, {
      type: "TOGGLE_FEET_CHECKED_AFTER",
    });

    expect(state.checkedSafetyIds).toEqual(["footwear-and-feet"]);
    expect(state.preGlucoseMgDl).toBe(124);
    expect(state.feetCheckedBefore).toBe(true);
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
      type: "TOGGLE_SAFETY_CHECK",
      checkId: "footwear-and-feet",
    });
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
    expect(record.feetCheckedBefore).toBe(true);
    expect(record.feetCheckedAfter).toBe(true);
    expect(record.postGlucoseMgDl).toBe(118);
    expect(record.completedWarmupIds).toEqual(["neck-shoulders"]);
    expect(record.exercises[0].completedSets).toBe(1);
  });
});
