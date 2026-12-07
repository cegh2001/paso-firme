import { describe, expect, it } from "vitest";
import {
  COOLDOWN_STRETCHES,
  MAIN_EXERCISES,
  WARMUP_MOVEMENTS,
  getExerciseById,
} from "@/modules/routine/domain/routine-catalog";

describe("routine catalog", () => {
  it("defines 4 warm-up movements totaling 5 minutes (300 seconds)", () => {
    expect(WARMUP_MOVEMENTS).toHaveLength(4);
    const totalSeconds = WARMUP_MOVEMENTS.reduce(
      (sum, movement) => sum + movement.durationSeconds,
      0
    );
    expect(totalSeconds).toBe(300);

    for (const movement of WARMUP_MOVEMENTS) {
      expect(movement.shortCue.length).toBeGreaterThan(10);
      expect(movement.shortCue.length).toBeLessThanOrEqual(90);
    }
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
      expect(exercise.shortTitle.length).toBeGreaterThan(3);
      expect(exercise.shortTitle.length).toBeLessThanOrEqual(65);
      expect(exercise.startCue.length).toBeGreaterThan(5);
      expect(exercise.startCue.length).toBeLessThanOrEqual(65);
      expect(exercise.effortCue.length).toBeGreaterThan(5);
      expect(exercise.effortCue.length).toBeLessThanOrEqual(65);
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

    for (const stretch of COOLDOWN_STRETCHES) {
      expect(stretch.shortCue.length).toBeGreaterThan(10);
      expect(stretch.shortCue.length).toBeLessThanOrEqual(90);
      expect(stretch.durationSeconds).toBeGreaterThanOrEqual(20);
    }
  });
});
