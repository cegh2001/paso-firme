import type { SessionSummaryRecord } from "@/modules/routine/domain/types";

export interface SessionHistoryReader {
  listSessions(): SessionSummaryRecord[];
}

export interface SessionHistoryWriter {
  saveSession(record: SessionSummaryRecord): void;
  clearHistory(): void;
}

export interface PreferencesStore {
  getLargeText(): boolean;
  setLargeText(enabled: boolean): void;
  getVoiceEnabled(): boolean;
  setVoiceEnabled(enabled: boolean): void;
}

export interface SessionRepository
  extends SessionHistoryReader,
    SessionHistoryWriter,
    PreferencesStore {}
