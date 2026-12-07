"use client";

import { Type, Volume2, VolumeX } from "lucide-react";

export interface TopNavProps {
  largeText: boolean;
  voiceEnabled: boolean;
  onToggleLargeText: () => void;
  onToggleVoice: () => void;
  onGoHome: () => void;
}

export function TopNav({
  largeText,
  voiceEnabled,
  onToggleLargeText,
  onToggleVoice,
  onGoHome,
}: TopNavProps) {
  return (
    <header className="nav-edge page-shell">
      <button type="button" className="nav-edge__brand" onClick={onGoHome}>
        Paso Firme
      </button>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn-quiet"
          aria-pressed={voiceEnabled}
          onClick={onToggleVoice}
        >
          {voiceEnabled ? (
            <Volume2 size={18} aria-hidden="true" />
          ) : (
            <VolumeX size={18} aria-hidden="true" />
          )}
          <span>{voiceEnabled ? "Voz: Sí" : "Voz: No"}</span>
        </button>

        <button
          type="button"
          className="btn-quiet"
          aria-pressed={largeText}
          onClick={onToggleLargeText}
        >
          <Type size={18} aria-hidden="true" />
          <span>{largeText ? "Texto normal" : "Texto grande"}</span>
        </button>
      </div>
    </header>
  );
}
