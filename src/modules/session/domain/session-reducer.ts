import { defaultProgressionPolicy } from "@/modules/routine/domain/progression-policy";
import {
  COOLDOWN_STRETCHES,
  MAIN_EXERCISES,
  WARMUP_MOVEMENTS,
} from "@/modules/routine/domain/routine-catalog";
import type {
  EffortRating,
  ExerciseId,
  ExerciseLogEntry,
  RoutinePrescription,
  SessionSummaryRecord,
} from "@/modules/routine/domain/types";
import type { ClockPort } from "@/modules/session/ports/clock-port";

export type SessionStage =
  | "home"
  | "warmup"
  | "exercises"
  | "cooldown"
  | "summary"
  | "history";

export interface RestTimerState {
  startedAtMs: number;
  durationSeconds: number;
  isRunning: boolean;
  pausedRemainingSeconds: number | null;
}

export interface GuidedSessionState {
  stage: SessionStage;
  prescription: RoutinePrescription;
  postGlucoseMgDl: number | null;
  feetCheckedAfter: boolean;
  completedWarmupIds: string[];
  completedCooldownIds: string[];
  activeWarmupIndex: number;
  activeCooldownIndex: number;
  activeExerciseIndex: number;
  exerciseLogs: Record<ExerciseId, ExerciseLogEntry>;
  restTimer: RestTimerState | null;
  notes: string;
}

export type SessionAction =
  | { type: "SET_STAGE"; stage: SessionStage }
  | { type: "SET_POST_GLUCOSE"; mgDl: number | null }
  | { type: "TOGGLE_FEET_CHECKED_AFTER" }
  | { type: "TOGGLE_WARMUP"; warmupId: string }
  | { type: "COMPLETE_WARMUP_STEP"; warmupId: string }
  | { type: "SELECT_WARMUP"; index: number }
  | { type: "TOGGLE_COOLDOWN"; cooldownId: string }
  | { type: "COMPLETE_COOLDOWN_STEP"; cooldownId: string }
  | { type: "SELECT_COOLDOWN"; index: number }
  | { type: "SELECT_EXERCISE"; index: number }
  | { type: "SET_EXERCISE_VARIANT"; exerciseId: ExerciseId; variantId: string }
  | { type: "ADJUST_WEIGHT"; exerciseId: ExerciseId; deltaKg: number }
  | { type: "SET_EXERCISE_EFFORT"; exerciseId: ExerciseId; effort: EffortRating }
  | { type: "COMPLETE_SET"; exerciseId: ExerciseId; nowMs: number }
  | { type: "UNDO_SET"; exerciseId: ExerciseId }
  | { type: "START_REST_TIMER"; durationSeconds: number; nowMs: number }
  | { type: "PAUSE_REST_TIMER"; remainingSeconds: number }
  | { type: "RESUME_REST_TIMER"; nowMs: number }
  | { type: "CLEAR_REST_TIMER" }
  | { type: "SET_NOTES"; notes: string }
  | { type: "RESET_SESSION"; completedSessionsCount: number };

const DEFAULT_DUMBBELL_WEIGHT_KG: Record<ExerciseId, number> = {
  "chair-squat": 0,
  "seated-shoulder-press": 2,
  "supported-one-arm-row": 2,
  "chest-press": 0,
  "seated-biceps-curl": 2,
  "supported-calf-raise": 0,
};

function clampWeightKg(value: number): number {
  const clamped = Math.max(0, Math.min(15, value));
  return Math.round(clamped * 2) / 2;
}

function createInitialLogs(
  prescription: RoutinePrescription
): Record<ExerciseId, ExerciseLogEntry> {
  const entries = MAIN_EXERCISES.map((exercise) => [
    exercise.id,
    {
      exerciseId: exercise.id,
      variantId: exercise.defaultVariantId,
      weightKg: DEFAULT_DUMBBELL_WEIGHT_KG[exercise.id],
      completedSets: 0,
      targetReps: prescription.maxReps,
      effort: "moderate" as EffortRating,
      controlledBreathing: true,
    },
  ]);

  return Object.fromEntries(entries) as Record<ExerciseId, ExerciseLogEntry>;
}

export function createInitialSessionState(
  completedSessionsCount: number
): GuidedSessionState {
  const prescription =
    defaultProgressionPolicy.getPrescriptionForCompletedSessions(
      completedSessionsCount
    );

  return {
    stage: "home",
    prescription,
    postGlucoseMgDl: null,
    feetCheckedAfter: false,
    completedWarmupIds: [],
    completedCooldownIds: [],
    activeWarmupIndex: 0,
    activeCooldownIndex: 0,
    activeExerciseIndex: 0,
    exerciseLogs: createInitialLogs(prescription),
    restTimer: null,
    notes: "",
  };
}

function toggleStringItem(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

function addUniqueStringItem(list: string[], value: string): string[] {
  return list.includes(value) ? list : [...list, value];
}

export function sessionReducer(
  state: GuidedSessionState,
  action: SessionAction
): GuidedSessionState {
  switch (action.type) {
    case "SET_STAGE":
      return {
        ...state,
        stage: action.stage,
        restTimer: action.stage === "exercises" ? state.restTimer : null,
      };
    case "SET_POST_GLUCOSE":
      return { ...state, postGlucoseMgDl: action.mgDl };
    case "TOGGLE_FEET_CHECKED_AFTER":
      return { ...state, feetCheckedAfter: !state.feetCheckedAfter };
    case "TOGGLE_WARMUP":
      return {
        ...state,
        completedWarmupIds: toggleStringItem(
          state.completedWarmupIds,
          action.warmupId
        ),
      };
    case "COMPLETE_WARMUP_STEP":
      return {
        ...state,
        completedWarmupIds: addUniqueStringItem(
          state.completedWarmupIds,
          action.warmupId
        ),
      };
    case "SELECT_WARMUP": {
      const clampedIndex = Math.max(
        0,
        Math.min(WARMUP_MOVEMENTS.length - 1, action.index)
      );
      return { ...state, activeWarmupIndex: clampedIndex };
    }
    case "TOGGLE_COOLDOWN":
      return {
        ...state,
        completedCooldownIds: toggleStringItem(
          state.completedCooldownIds,
          action.cooldownId
        ),
      };
    case "COMPLETE_COOLDOWN_STEP":
      return {
        ...state,
        completedCooldownIds: addUniqueStringItem(
          state.completedCooldownIds,
          action.cooldownId
        ),
      };
    case "SELECT_COOLDOWN": {
      const clampedIndex = Math.max(
        0,
        Math.min(COOLDOWN_STRETCHES.length - 1, action.index)
      );
      return { ...state, activeCooldownIndex: clampedIndex };
    }
    case "SELECT_EXERCISE": {
      const clampedIndex = Math.max(
        0,
        Math.min(MAIN_EXERCISES.length - 1, action.index)
      );
      return {
        ...state,
        activeExerciseIndex: clampedIndex,
        restTimer: null,
      };
    }
    case "SET_EXERCISE_VARIANT": {
      const current = state.exerciseLogs[action.exerciseId];
      return {
        ...state,
        exerciseLogs: {
          ...state.exerciseLogs,
          [action.exerciseId]: { ...current, variantId: action.variantId },
        },
      };
    }
    case "ADJUST_WEIGHT": {
      const current = state.exerciseLogs[action.exerciseId];
      return {
        ...state,
        exerciseLogs: {
          ...state.exerciseLogs,
          [action.exerciseId]: {
            ...current,
            weightKg: clampWeightKg(current.weightKg + action.deltaKg),
          },
        },
      };
    }
    case "SET_EXERCISE_EFFORT": {
      const current = state.exerciseLogs[action.exerciseId];
      return {
        ...state,
        exerciseLogs: {
          ...state.exerciseLogs,
          [action.exerciseId]: { ...current, effort: action.effort },
        },
      };
    }
    case "COMPLETE_SET": {
      const current = state.exerciseLogs[action.exerciseId];
      const nextSets = Math.min(state.prescription.sets, current.completedSets + 1);
      return {
        ...state,
        exerciseLogs: {
          ...state.exerciseLogs,
          [action.exerciseId]: { ...current, completedSets: nextSets },
        },
        restTimer: {
          startedAtMs: action.nowMs,
          durationSeconds: state.prescription.restSecondsDefault,
          isRunning: true,
          pausedRemainingSeconds: null,
        },
      };
    }
    case "UNDO_SET": {
      const current = state.exerciseLogs[action.exerciseId];
      return {
        ...state,
        exerciseLogs: {
          ...state.exerciseLogs,
          [action.exerciseId]: {
            ...current,
            completedSets: Math.max(0, current.completedSets - 1),
          },
        },
      };
    }
    case "START_REST_TIMER":
      return {
        ...state,
        restTimer: {
          startedAtMs: action.nowMs,
          durationSeconds: action.durationSeconds,
          isRunning: true,
          pausedRemainingSeconds: null,
        },
      };
    case "PAUSE_REST_TIMER":
      if (!state.restTimer) return state;
      return {
        ...state,
        restTimer: {
          ...state.restTimer,
          isRunning: false,
          pausedRemainingSeconds: Math.max(0, action.remainingSeconds),
        },
      };
    case "RESUME_REST_TIMER": {
      if (!state.restTimer || state.restTimer.pausedRemainingSeconds === null) {
        return state;
      }
      return {
        ...state,
        restTimer: {
          startedAtMs: action.nowMs,
          durationSeconds: state.restTimer.pausedRemainingSeconds,
          isRunning: true,
          pausedRemainingSeconds: null,
        },
      };
    }
    case "CLEAR_REST_TIMER":
      return { ...state, restTimer: null };
    case "SET_NOTES":
      return { ...state, notes: action.notes };
    case "RESET_SESSION":
      return createInitialSessionState(action.completedSessionsCount);
  }
}

export function buildSessionSummaryRecord(
  state: GuidedSessionState,
  clock: ClockPort
): SessionSummaryRecord {
  const nowMs = clock.now();
  return {
    id: `session-${nowMs}`,
    dateIso: clock.todayIso(),
    completedAtIso: new Date(nowMs).toISOString(),
    phaseLabel: state.prescription.phaseLabel,
    postGlucoseMgDl: state.postGlucoseMgDl,
    feetCheckedAfter: state.feetCheckedAfter,
    completedWarmupIds: [...state.completedWarmupIds],
    exercises: MAIN_EXERCISES.map((ex) => state.exerciseLogs[ex.id]),
    notes: state.notes.trim(),
  };
}
