import { describe, expect, it } from "vitest";
import {
  evaluateGlucoseReading,
  evaluateSafetyReadiness,
} from "@/modules/routine/domain/safety-policy";

describe("safety policy — glucose assessment", () => {
  it("blocks exercise when glucose is below 70 mg/dL (hypoglycemia)", () => {
    const result = evaluateGlucoseReading(64);
    expect(result.status).toBe("hypoglycemia");
    expect(result.canStart).toBe(false);
    expect(result.requiresCaution).toBe(true);
    expect(result.headline).toContain("Glucosa baja");
    expect(result.guidance).toContain("carbohidrato rápido");
  });

  it("allows exercise with caution when glucose is between 70 and 99 mg/dL", () => {
    const result = evaluateGlucoseReading(88);
    expect(result.status).toBe("caution_low");
    expect(result.canStart).toBe(true);
    expect(result.requiresCaution).toBe(true);
    expect(result.guidance).toContain("jugo pequeño");
  });

  it("clears exercise safely between 100 and 250 mg/dL", () => {
    const result = evaluateGlucoseReading(135);
    expect(result.status).toBe("safe");
    expect(result.canStart).toBe(true);
    expect(result.requiresCaution).toBe(false);
  });

  it("flags caution when glucose exceeds 250 mg/dL", () => {
    const result = evaluateGlucoseReading(280);
    expect(result.status).toBe("caution_high");
    expect(result.canStart).toBe(true);
    expect(result.requiresCaution).toBe(true);
    expect(result.guidance).toContain("médico");
  });

  it("returns invalid status without throwing for out-of-range or NaN readings", () => {
    expect(evaluateGlucoseReading(0).status).toBe("invalid");
    expect(evaluateGlucoseReading(0).canStart).toBe(false);
    expect(evaluateGlucoseReading(650).status).toBe("invalid");
    expect(evaluateGlucoseReading(Number.NaN).status).toBe("invalid");
  });
});

describe("safety policy — pre-session readiness", () => {
  it("reports missing mandatory check IDs when checklist is incomplete", () => {
    const readiness = evaluateSafetyReadiness(["footwear-and-feet"], null);
    expect(readiness.ready).toBe(false);
    expect(readiness.missingMandatoryIds).toEqual([
      "seated-support",
      "glucose-and-snack",
    ]);
    expect(readiness.blockingReason).toContain("obligatorias");
  });

  it("blocks readiness if mandatory checks pass but glucose is hypoglycemic", () => {
    const readiness = evaluateSafetyReadiness(
      ["footwear-and-feet", "seated-support", "glucose-and-snack"],
      62
    );
    expect(readiness.ready).toBe(false);
    expect(readiness.missingMandatoryIds).toEqual([]);
    expect(readiness.glucoseAssessment?.status).toBe("hypoglycemia");
    expect(readiness.blockingReason).toContain("Glucosa baja");
  });

  it("marks readiness true when mandatory checks are confirmed and glucose is optional or safe", () => {
    const withoutReading = evaluateSafetyReadiness(
      ["footwear-and-feet", "seated-support", "glucose-and-snack"],
      null
    );
    expect(withoutReading.ready).toBe(true);
    expect(withoutReading.missingMandatoryIds).toEqual([]);
    expect(withoutReading.blockingReason).toBeNull();

    const withSafeReading = evaluateSafetyReadiness(
      ["footwear-and-feet", "seated-support", "glucose-and-snack"],
      142
    );
    expect(withSafeReading.ready).toBe(true);
    expect(withSafeReading.glucoseAssessment?.status).toBe("safe");
  });
});
