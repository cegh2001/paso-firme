import type { SessionSummaryRecord } from "@/modules/routine/domain/types";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";

export class InMemorySessionRepository implements SessionRepository {
  private sessions: SessionSummaryRecord[];
  private largeText: boolean;

  constructor(
    initialSessions: SessionSummaryRecord[] = [],
    initialLargeText = false
  ) {
    this.sessions = [...initialSessions];
    this.largeText = initialLargeText;
  }

  listSessions(): SessionSummaryRecord[] {
    return [...this.sessions];
  }

  saveSession(record: SessionSummaryRecord): void {
    this.sessions = [record, ...this.sessions];
  }

  clearHistory(): void {
    this.sessions = [];
  }

  getLargeText(): boolean {
    return this.largeText;
  }

  setLargeText(enabled: boolean): void {
    this.largeText = enabled;
  }
}
