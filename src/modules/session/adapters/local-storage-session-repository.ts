import { z } from "zod";
import type { SessionSummaryRecord } from "@/modules/routine/domain/types";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";

const SESSIONS_STORAGE_KEY = "paso-firme:sessions:v1";
const LARGE_TEXT_STORAGE_KEY = "paso-firme:large-text:v1";
const VOICE_ENABLED_STORAGE_KEY = "paso-firme:voice-enabled:v1";

const exerciseLogSchema = z.object({
  exerciseId: z.enum([
    "chair-squat",
    "seated-shoulder-press",
    "supported-one-arm-row",
    "chest-press",
    "seated-biceps-curl",
    "supported-calf-raise",
  ]),
  variantId: z.string(),
  weightKg: z.number(),
  completedSets: z.number(),
  targetReps: z.number(),
  effort: z.enum(["easy", "moderate", "hard"]),
  controlledBreathing: z.boolean(),
});

const sessionSummarySchema = z.object({
  id: z.string(),
  dateIso: z.string(),
  completedAtIso: z.string(),
  phaseLabel: z.string(),
  postGlucoseMgDl: z.number().nullable(),
  feetCheckedAfter: z.boolean(),
  completedWarmupIds: z.array(z.string()),
  exercises: z.array(exerciseLogSchema),
  notes: z.string(),
});

const sessionListSchema = z.array(sessionSummarySchema);

export class LocalStorageSessionRepository implements SessionRepository {
  private getStorage(): Storage | null {
    if (typeof window === "undefined") {
      return null;
    }
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  }

  listSessions(): SessionSummaryRecord[] {
    const storage = this.getStorage();
    if (!storage) return [];

    try {
      const raw = storage.getItem(SESSIONS_STORAGE_KEY);
      if (!raw) return [];
      const parsedJson: unknown = JSON.parse(raw);
      const result = sessionListSchema.safeParse(parsedJson);
      return result.success ? result.data : [];
    } catch {
      return [];
    }
  }

  saveSession(record: SessionSummaryRecord): void {
    const storage = this.getStorage();
    if (!storage) return;
    const next = [record, ...this.listSessions()].slice(0, 60);
    try {
      storage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors cleanly without crashing guided workout
    }
  }

  clearHistory(): void {
    const storage = this.getStorage();
    if (!storage) return;
    try {
      storage.removeItem(SESSIONS_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }

  getLargeText(): boolean {
    const storage = this.getStorage();
    if (!storage) return false;
    try {
      return storage.getItem(LARGE_TEXT_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  }

  setLargeText(enabled: boolean): void {
    const storage = this.getStorage();
    if (!storage) return;
    try {
      storage.setItem(LARGE_TEXT_STORAGE_KEY, enabled ? "true" : "false");
    } catch {
      // Ignore storage access errors
    }
  }

  getVoiceEnabled(): boolean {
    const storage = this.getStorage();
    if (!storage) return true;
    try {
      return storage.getItem(VOICE_ENABLED_STORAGE_KEY) !== "false";
    } catch {
      return true;
    }
  }

  setVoiceEnabled(enabled: boolean): void {
    const storage = this.getStorage();
    if (!storage) return;
    try {
      storage.setItem(VOICE_ENABLED_STORAGE_KEY, enabled ? "true" : "false");
    } catch {
      // Ignore storage access errors
    }
  }
}
