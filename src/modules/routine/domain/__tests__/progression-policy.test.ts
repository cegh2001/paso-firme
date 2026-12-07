import { describe, expect, it } from "vitest";
import { defaultProgressionPolicy } from "@/modules/routine/domain/progression-policy";

describe("progression policy — phase prescription", () => {
  it("prescribes 2 sets of 10-12 reps for the first 6 completed sessions (weeks 1 and 2)", () => {
    for (const count of [0, 1, 5]) {
      const prescription =
        defaultProgressionPolicy.getPrescriptionForCompletedSessions(count);
      expect(prescription.phaseId).toBe("weeks_1_2");
      expect(prescription.phaseLabel).toBe("Semanas 1 y 2");
      expect(prescription.sets).toBe(2);
      expect(prescription.minReps).toBe(10);
      expect(prescription.maxReps).toBe(12);
      expect(prescription.restRangeSeconds).toEqual([60, 90]);
      expect(prescription.restSecondsDefault).toBe(75);
    }
  });

  it("upgrades to 3 sets of 10-12 reps from session 6 onward (week 3+)", () => {
    const prescription =
      defaultProgressionPolicy.getPrescriptionForCompletedSessions(6);
    expect(prescription.phaseId).toBe("week_3_plus");
    expect(prescription.phaseLabel).toBe("Semana 3 en adelante");
    expect(prescription.sets).toBe(3);
    expect(prescription.minReps).toBe(10);
    expect(prescription.maxReps).toBe(12);
  });
});

describe("progression policy — weight progression", () => {
  it("holds current weight when fewer than 2 recent qualifying sessions exist", () => {
    const result = defaultProgressionPolicy.evaluateWeightProgression({
      exerciseId: "seated-shoulder-press",
      recentLogs: [
        {
          exerciseId: "seated-shoulder-press",
          variantId: "neutral-grip",
          weightKg: 2,
          completedSets: 3,
          targetReps: 12,
          effort: "easy",
          controlledBreathing: true,
        },
      ],
    });

    expect(result.shouldIncreaseWeight).toBe(false);
    expect(result.suggestedIncrementKg).toBe(0);
  });

  it("holds weight if effort was hard or breathing was not controlled", () => {
    const hardEffort = defaultProgressionPolicy.evaluateWeightProgression({
      exerciseId: "seated-biceps-curl",
      recentLogs: [
        {
          exerciseId: "seated-biceps-curl",
          variantId: "seated-alternating",
          weightKg: 2,
          completedSets: 3,
          targetReps: 12,
          effort: "hard",
          controlledBreathing: true,
        },
        {
          exerciseId: "seated-biceps-curl",
          variantId: "seated-alternating",
          weightKg: 2,
          completedSets: 3,
          targetReps: 12,
          effort: "moderate",
          controlledBreathing: false,
        },
      ],
    });

    expect(hardEffort.shouldIncreaseWeight).toBe(false);
    expect(hardEffort.suggestedIncrementKg).toBe(0);
  });

  it("recommends gentle +0.5 kg progression after 2 controlled sessions of 3x12", () => {
    const ready = defaultProgressionPolicy.evaluateWeightProgression({
      exerciseId: "seated-shoulder-press",
      recentLogs: [
        {
          exerciseId: "seated-shoulder-press",
          variantId: "neutral-grip",
          weightKg: 2,
          completedSets: 3,
          targetReps: 12,
          effort: "moderate",
          controlledBreathing: true,
        },
        {
          exerciseId: "seated-shoulder-press",
          variantId: "neutral-grip",
          weightKg: 2,
          completedSets: 3,
          targetReps: 12,
          effort: "easy",
          controlledBreathing: true,
        },
      ],
    });

    expect(ready.shouldIncreaseWeight).toBe(true);
    expect(ready.suggestedIncrementKg).toBe(0.5);
    expect(ready.reason).toContain("3 series de 12");
  });
});

describe("progression policy — rest day advice", () => {
  it("reports ready_to_train when there is no prior session or 2+ days have passed", () => {
    expect(
      defaultProgressionPolicy.evaluateRestDayAdvice(null, "2026-12-06").status
    ).toBe("ready_to_train");

    expect(
      defaultProgressionPolicy.evaluateRestDayAdvice("2026-12-04", "2026-12-06")
        .status
    ).toBe("ready_to_train");
  });

  it("recommends active recovery when last strength session was yesterday", () => {
    const advice = defaultProgressionPolicy.evaluateRestDayAdvice(
      "2026-12-05",
      "2026-12-06"
    );
    expect(advice.status).toBe("rest_day_recommended");
    expect(advice.guidance).toContain("día de descanso");
    expect(advice.activeRecoveryOptions).toEqual([
      "Caminar 15 a 20 minutos a paso cómodo con calzado deportivo y medias sin costuras.",
      "Pedalear suave en bicicleta estática 15 a 20 minutos sin forzar el pulso.",
    ]);
  });

  it("notes already_trained_today when last session matches today", () => {
    const advice = defaultProgressionPolicy.evaluateRestDayAdvice(
      "2026-12-06",
      "2026-12-06"
    );
    expect(advice.status).toBe("already_trained_today");
  });
});
