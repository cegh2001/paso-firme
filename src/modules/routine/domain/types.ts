export type ExerciseId =
  | "chair-squat"
  | "seated-shoulder-press"
  | "supported-one-arm-row"
  | "chest-press"
  | "seated-biceps-curl"
  | "supported-calf-raise";

export type EffortRating = "easy" | "moderate" | "hard";

export type GlucoseStatus =
  | "hypoglycemia"
  | "caution_low"
  | "safe"
  | "caution_high"
  | "invalid";

export interface SafetyCheckItem {
  id: string;
  title: string;
  summary: string;
  whyItMatters: string;
  mandatoryForStart: boolean;
}

export interface GlucoseAssessment {
  status: GlucoseStatus;
  canStart: boolean;
  requiresCaution: boolean;
  headline: string;
  guidance: string;
}

export interface SafetyReadinessResult {
  ready: boolean;
  missingMandatoryIds: string[];
  glucoseAssessment: GlucoseAssessment | null;
  blockingReason: string | null;
}

export interface WarmupMovement {
  id: string;
  title: string;
  posture: string;
  instructions: string;
  durationSeconds: number;
  repetitionHint: string;
  benefit: string;
}

export interface CooldownStretch {
  id: string;
  title: string;
  instructions: string;
  durationLabel: string;
}

export interface BreathingCue {
  inhale: string;
  exhale: string;
  reminder: string;
}

export interface ExerciseVariant {
  id: string;
  label: string;
  postureBadge: string;
  whenToUse: string;
  steps: string[];
  youtubeSearchUrl: string;
}

export interface ExerciseDefinition {
  id: ExerciseId;
  order: number;
  title: string;
  shortLabel: string;
  targetZone: string;
  supportType: string;
  tempoNote: string;
  safetyTip: string;
  progressionNote: string;
  breathing: BreathingCue;
  defaultVariantId: string;
  variants: ExerciseVariant[];
}

export interface RoutinePrescription {
  phaseId: "weeks_1_2" | "week_3_plus";
  phaseLabel: string;
  weeklyFrequencyLabel: string;
  sessionDurationLabel: string;
  sets: number;
  minReps: number;
  maxReps: number;
  restRangeSeconds: [number, number];
  restSecondsDefault: number;
  effortGuidance: string;
}

export interface ExerciseLogEntry {
  exerciseId: ExerciseId;
  variantId: string;
  weightKg: number;
  completedSets: number;
  targetReps: number;
  effort: EffortRating;
  controlledBreathing: boolean;
}

export interface ProgressionEvaluationInput {
  exerciseId: ExerciseId;
  recentLogs: ExerciseLogEntry[];
}

export interface ProgressionRecommendation {
  shouldIncreaseWeight: boolean;
  suggestedIncrementKg: number;
  reason: string;
}

export type RestDayStatus =
  | "ready_to_train"
  | "already_trained_today"
  | "rest_day_recommended";

export interface RestDayAdvice {
  status: RestDayStatus;
  headline: string;
  guidance: string;
  activeRecoveryOptions: string[];
}

export interface SessionSummaryRecord {
  id: string;
  dateIso: string;
  completedAtIso: string;
  phaseLabel: string;
  preGlucoseMgDl: number | null;
  postGlucoseMgDl: number | null;
  feetCheckedBefore: boolean;
  feetCheckedAfter: boolean;
  completedWarmupIds: string[];
  exercises: ExerciseLogEntry[];
  notes: string;
}
