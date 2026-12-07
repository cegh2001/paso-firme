"use client";

import { Type } from "lucide-react";

export interface TopNavProps {
  largeText: boolean;
  onToggleLargeText: () => void;
}

export function TopNav({ largeText, onToggleLargeText }: TopNavProps) {
  return (
    <header className="nav-edge page-shell">
      <a href="#inicio" className="nav-edge__brand">
        Paso Firme
      </a>
      <button
        type="button"
        className="btn-quiet"
        aria-pressed={largeText}
        onClick={onToggleLargeText}
      >
        <Type size={18} aria-hidden="true" />
        <span>{largeText ? "Texto normal" : "Texto grande"}</span>
      </button>
    </header>
  );
}
