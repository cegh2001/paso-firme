import type {
  AudioCoachPort,
  CoachChimeKind,
} from "@/modules/session/ports/audio-coach-port";

export class SilentAudioCoach implements AudioCoachPort {
  readonly isSpeechSupported = true;
  readonly spoken: string[] = [];
  readonly chimes: CoachChimeKind[] = [];
  stopCount = 0;

  speak(text: string): void {
    this.spoken.push(text);
  }

  stop(): void {
    this.stopCount += 1;
  }

  playChime(kind: CoachChimeKind): void {
    this.chimes.push(kind);
  }
}
