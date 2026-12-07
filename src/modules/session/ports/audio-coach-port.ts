export type CoachChimeKind = "step" | "complete";

export interface AudioCoachPort {
  readonly isSpeechSupported: boolean;
  speak(text: string): void;
  stop(): void;
  playChime(kind: CoachChimeKind): void;
}
