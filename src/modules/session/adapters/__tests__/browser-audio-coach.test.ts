import { describe, expect, it } from "vitest";
import { BrowserAudioCoach } from "@/modules/session/adapters/browser-audio-coach";
import { SilentAudioCoach } from "@/modules/session/adapters/silent-audio-coach";

describe("audio coach adapters", () => {
  it("SilentAudioCoach records spoken cues, chimes, and stops cleanly", () => {
    const coach = new SilentAudioCoach();
    expect(coach.isSpeechSupported).toBe(true);

    coach.speak("Serie completada.");
    coach.playChime("step");
    coach.playChime("complete");
    coach.stop();

    expect(coach.spoken).toEqual(["Serie completada."]);
    expect(coach.chimes).toEqual(["step", "complete"]);
    expect(coach.stopCount).toBe(1);
  });

  it("BrowserAudioCoach degrades safely when speechSynthesis and AudioContext are unavailable", () => {
    const coach = new BrowserAudioCoach();
    expect(coach.isSpeechSupported).toBe(false);

    expect(() => coach.speak("Inhala despacio")).not.toThrow();
    expect(() => coach.playChime("step")).not.toThrow();
    expect(() => coach.playChime("complete")).not.toThrow();
    expect(() => coach.stop()).not.toThrow();
  });
});
