"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { defaultProgressionPolicy } from "@/modules/routine/domain/progression-policy";
import { MAIN_EXERCISES } from "@/modules/routine/domain/routine-catalog";
import type {
  EffortRating,
  ExerciseId,
  SessionSummaryRecord,
} from "@/modules/routine/domain/types";
import { BrowserAudioCoach } from "@/modules/session/adapters/browser-audio-coach";
import { LocalStorageSessionRepository } from "@/modules/session/adapters/local-storage-session-repository";
import {
  buildSessionSummaryRecord,
  createInitialSessionState,
  sessionReducer,
  type SessionStage,
} from "@/modules/session/domain/session-reducer";
import {
  computeRestTimerSnapshot,
  type RestTimerSnapshot,
} from "@/modules/session/domain/timer-engine";
import type {
  AudioCoachPort,
  CoachChimeKind,
} from "@/modules/session/ports/audio-coach-port";
import { systemClock, type ClockPort } from "@/modules/session/ports/clock-port";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";

export interface UseGuidedSessionOptions {
  repository?: SessionRepository;
  clock?: ClockPort;
  audioCoach?: AudioCoachPort;
}

export function useGuidedSession(options: UseGuidedSessionOptions = {}) {
  const repository = useMemo(
    () => options.repository ?? new LocalStorageSessionRepository(),
    [options.repository]
  );
  const audioCoach = useMemo(
    () => options.audioCoach ?? new BrowserAudioCoach(),
    [options.audioCoach]
  );
  const clock = options.clock ?? systemClock;

  const [history, setHistory] = useState<SessionSummaryRecord[]>(() =>
    repository.listSessions()
  );
  const [largeText, setLargeTextState] = useState<boolean>(() =>
    repository.getLargeText()
  );
  const [voiceEnabled, setVoiceEnabledState] = useState<boolean>(() =>
    repository.getVoiceEnabled()
  );
  const [state, dispatch] = useReducer(
    sessionReducer,
    history.length,
    createInitialSessionState
  );
  const [nowMs, setNowMs] = useState<number>(() => clock.now());
  const [lastSavedRecord, setLastSavedRecord] =
    useState<SessionSummaryRecord | null>(null);
  const announcedTimerStartRef = useRef<number | null>(null);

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

  const announce = useCallback(
    (text: string) => {
      if (!voiceEnabled) return;
      audioCoach.speak(text);
    },
    [audioCoach, voiceEnabled]
  );

  const playChime = useCallback(
    (kind: CoachChimeKind) => {
      if (!voiceEnabled) return;
      audioCoach.playChime(kind);
    },
    [audioCoach, voiceEnabled]
  );

  useEffect(() => {
    if (!state.restTimer || !restSnapshot?.isComplete) return;
    if (announcedTimerStartRef.current === state.restTimer.startedAtMs) return;
    announcedTimerStartRef.current = state.restTimer.startedAtMs;
    playChime("complete");
    announce("Descanso terminado. Cuando estés listo, seguimos.");
  }, [announce, playChime, restSnapshot, state.restTimer]);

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

  const toggleVoiceEnabled = useCallback(() => {
    setVoiceEnabledState((prev) => {
      const next = !prev;
      repository.setVoiceEnabled(next);
      if (next) {
        audioCoach.speak("Guía por voz activada.");
      } else {
        audioCoach.stop();
      }
      return next;
    });
  }, [audioCoach, repository]);

  const setStage = useCallback(
    (stage: SessionStage) => {
      audioCoach.stop();
      if (stage !== "summary") {
        setLastSavedRecord(null);
      }
      dispatch({ type: "SET_STAGE", stage });
    },
    [audioCoach]
  );

  const startRoutine = useCallback(() => {
    setLastSavedRecord(null);
    dispatch({ type: "SELECT_WARMUP", index: 0 });
    dispatch({ type: "SET_STAGE", stage: "warmup" });
    announce("Empecemos con el calentamiento suave de 5 minutos.");
  }, [announce]);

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
    dispatch({ type: "SET_STAGE", stage: "summary" });
    playChime("complete");
    announce("Sesión guardada. Excelente trabajo hoy.");
    return record;
  }, [announce, clock, playChime, repository, state]);

  const clearSavedHistory = useCallback(() => {
    repository.clearHistory();
    setHistory([]);
    setLastSavedRecord(null);
    dispatch({ type: "RESET_SESSION", completedSessionsCount: 0 });
    dispatch({ type: "SET_STAGE", stage: "history" });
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
    voiceEnabled,
    toggleVoiceEnabled,
    announce,
    playChime,
    setStage,
    startRoutine,
    restDayAdvice,
    restSnapshot,
    lastSavedRecord,
    totalCompletedSets,
    totalTargetSets,
    setPostGlucose: (mgDl: number | null) =>
      dispatch({ type: "SET_POST_GLUCOSE", mgDl }),
    toggleFeetCheckedAfter: () => dispatch({ type: "TOGGLE_FEET_CHECKED_AFTER" }),
    toggleWarmup: (warmupId: string) =>
      dispatch({ type: "TOGGLE_WARMUP", warmupId }),
    completeWarmupStep: (warmupId: string) =>
      dispatch({ type: "COMPLETE_WARMUP_STEP", warmupId }),
    selectWarmup: (index: number) =>
      dispatch({ type: "SELECT_WARMUP", index }),
    toggleCooldown: (cooldownId: string) =>
      dispatch({ type: "TOGGLE_COOLDOWN", cooldownId }),
    completeCooldownStep: (cooldownId: string) =>
      dispatch({ type: "COMPLETE_COOLDOWN_STEP", cooldownId }),
    selectCooldown: (index: number) =>
      dispatch({ type: "SELECT_COOLDOWN", index }),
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
      const prevCompleted = state.exerciseLogs[exerciseId].completedSets;
      const isLastSet = prevCompleted + 1 >= state.prescription.sets;
      setNowMs(currentNow);
      dispatch({ type: "COMPLETE_SET", exerciseId, nowMs: currentNow });
      playChime("step");
      announce(
        isLastSet
          ? "Ejercicio completado. Excelente trabajo."
          : "Serie completada. Descansa un momento."
      );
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
