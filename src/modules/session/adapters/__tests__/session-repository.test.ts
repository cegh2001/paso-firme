import { beforeEach, describe, expect, it } from "vitest";
import type { SessionSummaryRecord } from "@/modules/routine/domain/types";
import { InMemorySessionRepository } from "@/modules/session/adapters/in-memory-session-repository";
import { LocalStorageSessionRepository } from "@/modules/session/adapters/local-storage-session-repository";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";

function createSampleRecord(id: string, dateIso: string): SessionSummaryRecord {
  return {
    id,
    dateIso,
    completedAtIso: `${dateIso}T10:30:00.000Z`,
    phaseLabel: "Semanas 1 y 2",
    postGlucoseMgDl: 115,
    feetCheckedAfter: true,
    completedWarmupIds: ["neck-shoulders", "ankles-circulation"],
    exercises: [
      {
        exerciseId: "chair-squat",
        variantId: "bodyweight",
        weightKg: 0,
        completedSets: 2,
        targetReps: 12,
        effort: "moderate",
        controlledBreathing: true,
      },
    ],
    notes: "Sin molestias en rodillas.",
  };
}

function runRepositoryContractTests(
  name: string,
  makeRepo: () => SessionRepository
) {
  describe(`SessionRepository contract — ${name}`, () => {
    let repo: SessionRepository;

    beforeEach(() => {
      repo = makeRepo();
    });

    it("starts empty with largeText disabled and voiceEnabled enabled", () => {
      expect(repo.listSessions()).toEqual([]);
      expect(repo.getLargeText()).toBe(false);
      expect(repo.getVoiceEnabled()).toBe(true);
    });

    it("persists saved sessions in newest-first order and clears cleanly", () => {
      const first = createSampleRecord("s1", "2026-12-04");
      const second = createSampleRecord("s2", "2026-12-06");

      repo.saveSession(first);
      repo.saveSession(second);

      expect(repo.listSessions()).toEqual([second, first]);

      repo.clearHistory();
      expect(repo.listSessions()).toEqual([]);
    });

    it("persists largeText accessibility preference", () => {
      repo.setLargeText(true);
      expect(repo.getLargeText()).toBe(true);

      repo.setLargeText(false);
      expect(repo.getLargeText()).toBe(false);
    });

    it("persists voiceEnabled audio coach preference", () => {
      repo.setVoiceEnabled(false);
      expect(repo.getVoiceEnabled()).toBe(false);

      repo.setVoiceEnabled(true);
      expect(repo.getVoiceEnabled()).toBe(true);
    });
  });
}

runRepositoryContractTests(
  "InMemorySessionRepository",
  () => new InMemorySessionRepository()
);

runRepositoryContractTests("LocalStorageSessionRepository", () => {
  window.localStorage.clear();
  return new LocalStorageSessionRepository();
});

describe("LocalStorageSessionRepository resilience", () => {
  it("recovers safely when stored JSON is malformed or invalid", () => {
    window.localStorage.clear();
    window.localStorage.setItem("paso-firme:sessions:v1", "{bad-json");
    const repo = new LocalStorageSessionRepository();
    expect(repo.listSessions()).toEqual([]);

    window.localStorage.setItem(
      "paso-firme:sessions:v1",
      JSON.stringify([{ invalid: true }])
    );
    expect(repo.listSessions()).toEqual([]);
  });
});
