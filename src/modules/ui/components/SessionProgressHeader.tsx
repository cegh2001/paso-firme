"use client";

import { ArrowLeft } from "lucide-react";

export interface SessionProgressHeaderProps {
  label: string;
  currentStep: number;
  totalSteps: number;
  onGoHome: () => void;
}

export function SessionProgressHeader({
  label,
  currentStep,
  totalSteps,
  onGoHome,
}: SessionProgressHeaderProps) {
  const safeTotal = Math.max(1, totalSteps);
  const clampedStep = Math.max(1, Math.min(safeTotal, currentStep));
  const percent = Math.round((clampedStep / safeTotal) * 100);

  return (
    <div className="stage-progress">
      <div className="stage-progress__top">
        <span
          className="stage-progress__label"
          data-testid="stage-progress-label"
        >
          {label}
        </span>
        <button type="button" className="btn-quiet" onClick={onGoHome}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Inicio</span>
        </button>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={1}
        aria-valuemax={safeTotal}
        aria-valuenow={clampedStep}
      >
        <div
          className="progress-track__fill"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
