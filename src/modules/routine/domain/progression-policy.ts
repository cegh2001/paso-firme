import type {
  ProgressionEvaluationInput,
  ProgressionRecommendation,
  RestDayAdvice,
  RoutinePrescription,
} from "@/modules/routine/domain/types";

export interface ProgressionPolicy {
  getPrescriptionForCompletedSessions(
    completedSessionsCount: number
  ): RoutinePrescription;
  evaluateWeightProgression(
    input: ProgressionEvaluationInput
  ): ProgressionRecommendation;
  evaluateRestDayAdvice(
    lastSessionIsoDate: string | null,
    todayIsoDate: string
  ): RestDayAdvice;
}

const ACTIVE_RECOVERY_OPTIONS: string[] = [
  "Caminar 15 a 20 minutos a paso cómodo con calzado deportivo y medias sin costuras.",
  "Pedalear suave en bicicleta estática 15 a 20 minutos sin forzar el pulso.",
];

const MS_PER_DAY = 86_400_000;
const WEEKS_1_2_SESSION_THRESHOLD = 6;
const QUALIFYING_SESSIONS_FOR_INCREMENT = 2;
const TARGET_SETS_FOR_INCREMENT = 3;
const TARGET_REPS_FOR_INCREMENT = 12;

function parseIsoDayUtcMs(isoDate: string): number {
  const [yearStr, monthStr, dayStr] = isoDate.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  return Date.UTC(year, month - 1, day);
}

export const defaultProgressionPolicy: ProgressionPolicy = {
  getPrescriptionForCompletedSessions(
    completedSessionsCount: number
  ): RoutinePrescription {
    if (completedSessionsCount < WEEKS_1_2_SESSION_THRESHOLD) {
      return {
        phaseId: "weeks_1_2",
        phaseLabel: "Semanas 1 y 2",
        weeklyFrequencyLabel: "2 a 3 días por semana",
        sessionDurationLabel: "25 a 35 minutos",
        sets: 2,
        minReps: 10,
        maxReps: 12,
        restRangeSeconds: [60, 90],
        restSecondsDefault: 75,
        effortGuidance:
          "Peso muy ligero; termina cada serie sintiendo que trabajaste pero pudiendo hacer 2 o 3 repeticiones más sin perder la técnica.",
      };
    }

    return {
      phaseId: "week_3_plus",
      phaseLabel: "Semana 3 en adelante",
      weeklyFrequencyLabel: "2 a 3 días por semana",
      sessionDurationLabel: "25 a 35 minutos",
      sets: 3,
      minReps: 10,
      maxReps: 12,
      restRangeSeconds: [60, 90],
      restSecondsDefault: 75,
      effortGuidance:
        "Sube el peso solo cuando completes las 3 series de 12 repeticiones con total control y respiración fluida.",
    };
  },

  evaluateWeightProgression(
    input: ProgressionEvaluationInput
  ): ProgressionRecommendation {
    const recent = input.recentLogs.slice(0, QUALIFYING_SESSIONS_FOR_INCREMENT);
    if (recent.length < QUALIFYING_SESSIONS_FOR_INCREMENT) {
      return {
        shouldIncreaseWeight: false,
        suggestedIncrementKg: 0,
        reason:
          "Mantén el peso actual mientras acumulas control técnico en al menos dos sesiones completas.",
      };
    }

    const allQualified = recent.every(
      (log) =>
        log.completedSets >= TARGET_SETS_FOR_INCREMENT &&
        log.targetReps >= TARGET_REPS_FOR_INCREMENT &&
        log.effort !== "hard" &&
        log.controlledBreathing
    );

    if (!allQualified) {
      return {
        shouldIncreaseWeight: false,
        suggestedIncrementKg: 0,
        reason:
          "Consolida primero las 3 series de 12 repeticiones con respiración fluida y esfuerzo cómodo o justo antes de subir el peso.",
      };
    }

    return {
      shouldIncreaseWeight: true,
      suggestedIncrementKg: 0.5,
      reason:
        "Completaste 3 series de 12 repeticiones con buen control y respiración fluida; puedes probar un incremento suave de 0,5 a 1 kg.",
    };
  },

  evaluateRestDayAdvice(
    lastSessionIsoDate: string | null,
    todayIsoDate: string
  ): RestDayAdvice {
    if (!lastSessionIsoDate) {
      return {
        status: "ready_to_train",
        headline: "Día apto para entrenar fuerza",
        guidance:
          "Recuerda iniciar con los 5 minutos de calentamiento y mantener un ritmo tranquilo y controlado.",
        activeRecoveryOptions: ACTIVE_RECOVERY_OPTIONS,
      };
    }

    const diffDays = Math.round(
      (parseIsoDayUtcMs(todayIsoDate) - parseIsoDayUtcMs(lastSessionIsoDate)) /
        MS_PER_DAY
    );

    if (diffDays <= 0) {
      return {
        status: "already_trained_today",
        headline: "Ya registraste una sesión hoy",
        guidance:
          "El músculo crece y mejora la sensibilidad a la insulina mientras descansa. Hidrátate bien y deja la próxima sesión de fuerza para pasado mañana.",
        activeRecoveryOptions: ACTIVE_RECOVERY_OPTIONS,
      };
    }

    if (diffDays === 1) {
      return {
        status: "rest_day_recommended",
        headline: "Hoy toca día de descanso muscular",
        guidance:
          "Entrenaste fuerza ayer. Conviene dejar al menos un día de descanso entre sesiones de mancuernas; hoy puedes optar por movimiento aeróbico suave.",
        activeRecoveryOptions: ACTIVE_RECOVERY_OPTIONS,
      };
    }

    return {
      status: "ready_to_train",
      headline: "Día apto para entrenar fuerza",
      guidance:
        "Ya cumpliste el descanso entre sesiones. Comienza por las verificaciones de seguridad y el calentamiento de 5 minutos.",
      activeRecoveryOptions: ACTIVE_RECOVERY_OPTIONS,
    };
  },
};
