import { describe, expect, it } from "vitest";
import {
  COOLDOWN_STRETCHES,
  MAIN_EXERCISES,
  SAFETY_PRECAUTIONS,
  WARMUP_MOVEMENTS,
  getExerciseById,
} from "@/modules/routine/domain/routine-catalog";

describe("routine catalog", () => {
  it("contains all 6 diabetes and neuropathy safety precautions with mandatory daily checks", () => {
    expect(SAFETY_PRECAUTIONS.map((item) => item.id)).toEqual([
      "medical-clearance",
      "footwear-and-feet",
      "seated-support",
      "glucose-and-snack",
      "fluid-breathing",
      "secure-grip",
    ]);

    const mandatoryIds = SAFETY_PRECAUTIONS.filter(
      (item) => item.mandatoryForStart
    ).map((item) => item.id);

    expect(mandatoryIds).toEqual([
      "footwear-and-feet",
      "seated-support",
      "glucose-and-snack",
    ]);
  });

  it("defines 4 warm-up movements totaling 5 minutes (300 seconds)", () => {
    expect(WARMUP_MOVEMENTS).toHaveLength(4);
    const totalSeconds = WARMUP_MOVEMENTS.reduce(
      (sum, movement) => sum + movement.durationSeconds,
      0
    );
    expect(totalSeconds).toBe(300);
  });

  it("defines the 6 full-body exercises in exact progressive sequence", () => {
    expect(MAIN_EXERCISES.map((exercise) => exercise.id)).toEqual([
      "chair-squat",
      "seated-shoulder-press",
      "supported-one-arm-row",
      "chest-press",
      "seated-biceps-curl",
      "supported-calf-raise",
    ]);

    for (const exercise of MAIN_EXERCISES) {
      expect(exercise.breathing.inhale.length).toBeGreaterThan(5);
      expect(exercise.breathing.exhale.length).toBeGreaterThan(5);
      expect(exercise.variants.length).toBeGreaterThanOrEqual(1);

      const defaultVariant = exercise.variants.find(
        (variant) => variant.id === exercise.defaultVariantId
      );
      expect(defaultVariant?.id).toBe(exercise.defaultVariantId);

      for (const variant of exercise.variants) {
        expect(variant.steps.length).toBeGreaterThanOrEqual(2);
        expect(variant.youtubeSearchUrl.startsWith("https://www.youtube.com/")).toBe(
          true
        );
      }
    }
  });

  it("defaults chair squat to bodyweight and exposes wall/floor chest press and standing/seated calf raise", () => {
    const chairSquat = getExerciseById("chair-squat");
    expect(chairSquat.defaultVariantId).toBe("bodyweight");
    expect(chairSquat.variants.map((v) => v.id)).toEqual([
      "bodyweight",
      "goblet-progression",
    ]);

    const chestPress = getExerciseById("chest-press");
    expect(chestPress.defaultVariantId).toBe("wall-pushup");
    expect(chestPress.variants.map((v) => v.id)).toEqual([
      "wall-pushup",
      "floor-press",
    ]);

    const calfRaise = getExerciseById("supported-calf-raise");
    expect(calfRaise.defaultVariantId).toBe("standing-chair");
    expect(calfRaise.variants.map((v) => v.id)).toEqual([
      "standing-chair",
      "seated-dumbbells",
    ]);
  });

  it("includes 3 seated cool-down stretches", () => {
    expect(COOLDOWN_STRETCHES.map((item) => item.id)).toEqual([
      "seated-hamstring",
      "cross-body-shoulder",
      "deep-breathing",
    ]);
  });
});
