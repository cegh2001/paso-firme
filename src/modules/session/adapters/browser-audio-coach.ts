import type {
  AudioCoachPort,
  CoachChimeKind,
} from "@/modules/session/ports/audio-coach-port";

interface WebkitAudioWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

export class BrowserAudioCoach implements AudioCoachPort {
  private audioContext: AudioContext | null = null;

  get isSpeechSupported(): boolean {
    return (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof SpeechSynthesisUtterance !== "undefined"
    );
  }

  speak(text: string): void {
    if (!this.isSpeechSupported) return;

    try {
      const synthesis = window.speechSynthesis;
      synthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = 0.94;
      utterance.pitch = 1;

      const voices = synthesis.getVoices();
      const spanishVoice = voices.find((voice) =>
        voice.lang.toLowerCase().startsWith("es")
      );
      if (spanishVoice) {
        utterance.voice = spanishVoice;
      }

      synthesis.speak(utterance);
    } catch {
      // Speech synthesis unavailable or blocked; fail silently
    }
  }

  stop(): void {
    if (!this.isSpeechSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech cleanup errors
    }
  }

  playChime(kind: CoachChimeKind): void {
    const context = this.getOrCreateAudioContext();
    if (!context) return;

    try {
      if (context.state === "suspended") {
        void context.resume();
      }
      const startTime = context.currentTime;
      if (kind === "step") {
        this.scheduleTone(context, 440, startTime, 0.12);
        return;
      }
      this.scheduleTone(context, 523.25, startTime, 0.14);
      this.scheduleTone(context, 659.25, startTime + 0.16, 0.22);
    } catch {
      // Audio playback blocked by browser policy; ignore cleanly
    }
  }

  private getOrCreateAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.audioContext) return this.audioContext;

    const audioWindow = window as WebkitAudioWindow;
    const AudioCtor = window.AudioContext ?? audioWindow.webkitAudioContext;
    if (!AudioCtor) return null;

    try {
      this.audioContext = new AudioCtor();
      return this.audioContext;
    } catch {
      return null;
    }
  }

  private scheduleTone(
    context: AudioContext,
    frequencyHz: number,
    startTime: number,
    durationSeconds: number
  ): void {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequencyHz, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.08, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + durationSeconds
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + durationSeconds + 0.02);
  }
}
