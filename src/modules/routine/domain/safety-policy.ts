import { SAFETY_PRECAUTIONS } from "@/modules/routine/domain/routine-catalog";
import type {
  GlucoseAssessment,
  SafetyReadinessResult,
} from "@/modules/routine/domain/types";

const MIN_VALID_GLUCOSE = 20;
const MAX_VALID_GLUCOSE = 600;
const HYPOGLYCEMIA_THRESHOLD = 70;
const LOW_CAUTION_THRESHOLD = 100;
const HIGH_CAUTION_THRESHOLD = 250;

export function evaluateGlucoseReading(mgDl: number): GlucoseAssessment {
  if (
    !Number.isFinite(mgDl) ||
    mgDl < MIN_VALID_GLUCOSE ||
    mgDl > MAX_VALID_GLUCOSE
  ) {
    return {
      status: "invalid",
      canStart: false,
      requiresCaution: true,
      headline: "Valor fuera de rango habitual",
      guidance:
        "Ingresa un valor válido entre 20 y 600 mg/dL, o deja el campo vacío si no te mediste hoy.",
    };
  }

  if (mgDl < HYPOGLYCEMIA_THRESHOLD) {
    return {
      status: "hypoglycemia",
      canStart: false,
      requiresCaution: true,
      headline: "Glucosa baja: no entrenes todavía",
      guidance:
        "Tu lectura está por debajo de 70 mg/dL. Toma un carbohidrato rápido (un jugo pequeño o caramelos), descansa 15 minutos y vuelve a medir antes de hacer fuerza.",
    };
  }

  if (mgDl < LOW_CAUTION_THRESHOLD) {
    return {
      status: "caution_low",
      canStart: true,
      requiresCaution: true,
      headline: "Glucosa en límite bajo: precaución extra",
      guidance:
        "Puedes entrenar suave si te sientes bien, pero considera tomar un carbohidrato ligero antes y ten un jugo pequeño a la mano durante toda la sesión.",
    };
  }

  if (mgDl <= HIGH_CAUTION_THRESHOLD) {
    return {
      status: "safe",
      canStart: true,
      requiresCaution: false,
      headline: "Rango seguro para entrenar",
      guidance:
        "Mantén agua cerca, respira fluido en cada repetición y vuelve a medir al terminar las primeras semanas.",
    };
  }

  return {
    status: "caution_high",
    canStart: true,
    requiresCaution: true,
    headline: "Glucosa elevada: hidratación y moderación",
    guidance:
      "Con valores mayores a 250 mg/dL evita esfuerzos intensos, hidrátate bien y sigue las indicaciones de tu médico ante malestar o cetonas.",
  };
}

export function evaluateSafetyReadiness(
  checkedIds: readonly string[],
  preGlucoseMgDl: number | null
): SafetyReadinessResult {
  const checkedSet = new Set(checkedIds);
  const missingMandatoryIds = SAFETY_PRECAUTIONS.filter(
    (item) => item.mandatoryForStart && !checkedSet.has(item.id)
  ).map((item) => item.id);

  const glucoseAssessment =
    preGlucoseMgDl !== null ? evaluateGlucoseReading(preGlucoseMgDl) : null;

  if (missingMandatoryIds.length > 0) {
    return {
      ready: false,
      missingMandatoryIds,
      glucoseAssessment,
      blockingReason:
        "Confirma las verificaciones obligatorias de calzado/pies, apoyo estable y carbohidrato rápido antes de comenzar.",
    };
  }

  if (glucoseAssessment && !glucoseAssessment.canStart) {
    return {
      ready: false,
      missingMandatoryIds: [],
      glucoseAssessment,
      blockingReason: glucoseAssessment.headline,
    };
  }

  return {
    ready: true,
    missingMandatoryIds: [],
    glucoseAssessment,
    blockingReason: null,
  };
}
