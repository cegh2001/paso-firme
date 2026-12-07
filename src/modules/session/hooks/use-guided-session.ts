"use client";

import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { defaultProgressionPolicy } from "@/modules/routine/domain/progression-policy";
import { MAIN_EXERCISES } from "@/modules/routine/domain/routine-catalog";
import { evaluateSafetyReadiness } from "@/modules/routine/domain/safety-policy";
import type {
  EffortRating,
  ExerciseId,
  SessionSummaryRecord,
} from "@/modules/routine/domain/types";
import { LocalStorageSessionRepository } from "@/modules/session/adapters/local-storage-session-repository";
import {
  buildSessionSummaryRecord,
  createInitialSessionState,
  sessionReducer,
} from "@/modules/session/domain/session-reducer";
import {
  computeRestTimerSnapshot,
  type RestTimerSnapshot,
} from "@/modules/session/domain/timer-engine";
import { systemClock, type ClockPort } from "@/modules/session/ports/clock-port";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";

export interface UseGuidedSessionOptions {
  repository?: SessionRepository;
  clock?: ClockPort;
}

export function useGuidedSession(options: UseGuidedSessionOptions = {}) {
  const repository = useMemo(
    () => options.repository ?? new LocalStorageSessionRepository(),
    [options.repository]
  );
  const clock = options.clock ?? systemClock;

  const [history, setHistory] = useState<SessionSummaryRecord[]>(() =>
    repository.listSessions()
  );
  const [largeText, setLargeTextState] = useState<boolean>(() =>
    repository.getLargeText()
  );
  const [state, dispatch] = useReducer(
    sessionReducer,
    history.length,
    createInitialSessionState
  );
  const [nowMs, setNowMs] = useState<number>(() => clock.now());
  const [lastSavedRecord, setLastSavedRecord] =
    useState<SessionSummaryRecord | null>(null);

  useEffect(() => {
    if (!state.restTimer || !state.restTimer.isRunning) {
      return;
    }
    const intervalId = window.setInterval(() => {
      setNowMs(clock.now());
    }, 250);
    return () => window.clearInterval(intervalId);
  }, [clock, state.restTimer]);

  const restSnapshot: RestTimerSnapshot | null = useMemo(() => {
    if (!state.restTimer) return null;
    if (!state.restTimer.isRunning) {
      const remaining = state.restTimer.pausedRemainingSeconds ?? 0;
      return {
        remainingSeconds: remaining,
        progressRatio:
          1 - remaining / Math.max(1, state.restTimer.durationSeconds),
        isComplete: remaining === 0,
      };
    }
    return computeRestTimerSnapshot(
      state.restTimer.startedAtMs,
      state.restTimer.durationSeconds,
      nowMs
    );
  }, [nowMs, state.restTimer]);

  const readiness = useMemo(
    () => evaluateSafetyReadiness(state.checkedSafetyIds, state.preGlucoseMgDl),
    [state.checkedSafetyIds, state.preGlucoseMgDl]
  );

  const restDayAdvice = useMemo(
    () =>
      defaultProgressionPolicy.evaluateRestDayAdvice(
        history[0]?.dateIso ?? null,
        clock.todayIso()
      ),
    [clock, history]
  );

  const toggleLargeText = useCallback(() => {
    setLargeTextState((prev) => {
      const next = !prev;
      repository.setLargeText(next);
      return next;
    });
  }, [repository]);

  const saveCompletedSession = useCallback(() => {
    const record = buildSessionSummaryRecord(state, clock);
    repository.saveSession(record);
    const updatedHistory = repository.listSessions();
    setHistory(updatedHistory);
    setLastSavedRecord(record);
    dispatch({
      type: "RESET_SESSION",
      completedSessionsCount: updatedHistory.length,
    });
    return record;
  }, [clock, repository, state]);

  const clearSavedHistory = useCallback(() => {
    repository.clearHistory();
    setHistory([]);
    setLastSavedRecord(null);
    dispatch({ type: "RESET_SESSION", completedSessionsCount: 0 });
  }, [repository]);

  const totalCompletedSets = useMemo(
    () =>
      MAIN_EXERCISES.reduce(
        (sum, ex) => sum + state.exerciseLogs[ex.id].completedSets,
        0
      ),
    [state.exerciseLogs]
  );

  const totalTargetSets = MAIN_EXERCISES.length * state.prescription.sets;

  return {
    state,
    history,
    largeText,
    toggleLargeText,
    readiness,
    restDayAdvice,
    restSnapshot,
    lastSavedRecord,
    totalCompletedSets,
    totalTargetSets,
    toggleSafetyCheck: (checkId: string) =>
      dispatch({ type: "TOGGLE_SAFETY_CHECK", checkId }),
    setPreGlucose: (mgDl: number | null) =>
      dispatch({ type: "SET_PRE_GLUCOSE", mgDl }),
    setPostGlucose: (mgDl: number | null) =>
      dispatch({ type: "SET_POST_GLUCOSE", mgDl }),
    toggleFeetCheckedAfter: () => dispatch({ type: "TOGGLE_FEET_CHECKED_AFTER" }),
    toggleWarmup: (warmupId: string) =>
      dispatch({ type: "TOGGLE_WARMUP", warmupId }),
    toggleCooldown: (cooldownId: string) =>
      dispatch({ type: "TOGGLE_COOLDOWN", cooldownId }),
    selectExercise: (index: number) =>
      dispatch({ type: "SELECT_EXERCISE", index }),
    setExerciseVariant: (exerciseId: ExerciseId, variantId: string) =>
      dispatch({ type: "SET_EXERCISE_VARIANT", exerciseId, variantId }),
    adjustWeight: (exerciseId: ExerciseId, deltaKg: number) =>
      dispatch({ type: "ADJUST_WEIGHT", exerciseId, deltaKg }),
    setExerciseEffort: (exerciseId: ExerciseId, effort: EffortRating) =>
      dispatch({ type: "SET_EXERCISE_EFFORT", exerciseId, effort }),
    completeSet: (exerciseId: ExerciseId) => {
      const currentNow = clock.now();
      setNowMs(currentNow);
      dispatch({ type: "COMPLETE_SET", exerciseId, nowMs: currentNow });
    },
    undoSet: (exerciseId: ExerciseId) =>
      dispatch({ type: "UNDO_SET", exerciseId }),
    startRestTimer: (durationSeconds: number) => {
      const currentNow = clock.now();
      setNowMs(currentNow);
      dispatch({ type: "START_REST_TIMER", durationSeconds, nowMs: currentNow });
    },
    pauseRestTimer: () =>
      dispatch({
        type: "PAUSE_REST_TIMER",
        remainingSeconds: restSnapshot?.remainingSeconds ?? 0,
      }),
    resumeRestTimer: () => {
      const currentNow = clock.now();
      setNowMs(currentNow);
      dispatch({ type: "RESUME_REST_TIMER", nowMs: currentNow });
    },
    clearRestTimer: () => dispatch({ type: "CLEAR_REST_TIMER" }),
    setNotes: (notes: string) => dispatch({ type: "SET_NOTES", notes }),
    saveCompletedSession,
    clearSavedHistory,
  };
}
