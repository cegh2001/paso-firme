"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { COOLDOWN_STRETCHES } from "@/modules/routine/domain/routine-catalog";
import type { CooldownStretch } from "@/modules/routine/domain/types";
import { formatCountdown } from "@/modules/session/domain/timer-engine";
import type { CoachChimeKind } from "@/modules/session/ports/audio-coach-port";
import { SessionProgressHeader } from "@/modules/ui/components/SessionProgressHeader";

export interface CooldownAndLogStageProps {
  activeIndex: number;
  completedCooldownIds: string[];
  onSelectCooldown: (index: number) => void;
  onCompleteCooldownStep: (cooldownId: string) => void;
  onFinishCooldown: () => void;
  onGoHome: () => void;
  onAnnounce: (text: string) => void;
  onPlayChime: (kind: CoachChimeKind) => void;
}

interface CooldownStepCardProps {
  stretch: CooldownStretch;
  isDone: boolean;
  isLastStep: boolean;
  canGoPrev: boolean;
  onCompleteStep: () => void;
  onPrev: () => void;
  onNext: () => void;
  onFinishCooldown: () => void;
  onAnnounce: (text: string) => void;
  onPlayChime: (kind: CoachChimeKind) => void;
}

function CooldownStepCard({
  stretch,
  isDone,
  isLastStep,
  canGoPrev,
  onCompleteStep,
  onPrev,
  onNext,
  onFinishCooldown,
  onAnnounce,
  onPlayChime,
}: CooldownStepCardProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(
    stretch.durationSeconds
  );
  const [isRunning, setIsRunning] = useState(false);
  const endAtMsRef = useRef<number>(0);
  const callbacksRef = useRef({ onCompleteStep, onAnnounce, onPlayChime });

  useEffect(() => {
    callbacksRef.current = { onCompleteStep, onAnnounce, onPlayChime };
  });

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      const left = Math.max(
        0,
        Math.ceil((endAtMsRef.current - Date.now()) / 1000)
      );
      setRemainingSeconds(left);
      if (left <= 0) {
        window.clearInterval(interval);
        setIsRunning(false);
        callbacksRef.current.onCompleteStep();
        callbacksRef.current.onPlayChime("complete");
        callbacksRef.current.onAnnounce("Estiramiento completado.");
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const progressPercent = Math.round(
    ((stretch.durationSeconds - remainingSeconds) /
      Math.max(1, stretch.durationSeconds)) *
      100
  );

  const handleToggleTimer = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    const baseSeconds =
      remainingSeconds <= 0 ? stretch.durationSeconds : remainingSeconds;
    if (remainingSeconds <= 0) {
      setRemainingSeconds(stretch.durationSeconds);
    }
    endAtMsRef.current = Date.now() + baseSeconds * 1000;
    onAnnounce(`${stretch.title}. ${stretch.shortCue}`);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(stretch.durationSeconds);
  };

  return (
    <div className="coach-card flex flex-col gap-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Vuelta a la calma · {stretch.durationLabel}
        </p>
        <h2 className="mt-1 text-2xl">{stretch.title}</h2>
        <p className="mt-2 text-base text-[var(--color-muted)]">
          {stretch.shortCue}
        </p>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5 text-center">
        <p className="rest-focus-card__clock" data-testid="cooldown-clock">
          {remainingSeconds === 0 ? "Listo" : formatCountdown(remainingSeconds)}
        </p>
        <div className="progress-track mt-3">
          <div
            className="progress-track__fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {isDone || remainingSeconds === 0 ? (
          <button
            type="button"
            className="btn-primary btn-primary--lg flex-1"
            onClick={isLastStep ? onFinishCooldown : onNext}
          >
            <CheckCircle2 size={20} aria-hidden="true" />
            <span>
              {isLastStep ? "Terminar y guardar" : "Siguiente estiramiento"}
            </span>
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary btn-primary--lg flex-1"
            onClick={handleToggleTimer}
          >
            {isRunning ? (
              <>
                <Pause size={20} aria-hidden="true" />
                <span>Pausar tiempo</span>
              </>
            ) : (
              <>
                <Play size={20} aria-hidden="true" />
                <span>Iniciar tiempo</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          className="btn-quiet"
          aria-label={`Escuchar ${stretch.title}`}
          onClick={() => onAnnounce(`${stretch.title}. ${stretch.shortCue}`)}
        >
          <Volume2 size={18} aria-hidden="true" />
          <span>Escuchar</span>
        </button>

        <button
          type="button"
          className="btn-quiet"
          aria-label={`Reiniciar ${stretch.title}`}
          onClick={handleReset}
        >
          <RotateCcw size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule)] pt-4">
        <div className="flex gap-2">
          <button
            type="button"
            className="btn-quiet"
            disabled={!canGoPrev}
            onClick={onPrev}
          >
            <ChevronLeft size={18} aria-hidden="true" />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            className="btn-quiet"
            onClick={isLastStep ? onFinishCooldown : onNext}
          >
            <span>{isLastStep ? "Terminar y guardar" : "Saltar paso"}</span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        {!isLastStep && (
          <button
            type="button"
            className="link-typographic border-0 bg-transparent p-0"
            onClick={onFinishCooldown}
          >
            <span>Ir a guardar</span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export function CooldownAndLogStage({
  activeIndex,
  completedCooldownIds,
  onSelectCooldown,
  onCompleteCooldownStep,
  onFinishCooldown,
  onGoHome,
  onAnnounce,
  onPlayChime,
}: CooldownAndLogStageProps) {
  const safeIndex = Math.max(
    0,
    Math.min(COOLDOWN_STRETCHES.length - 1, activeIndex)
  );
  const stretch = COOLDOWN_STRETCHES[safeIndex];
  const isDone = completedCooldownIds.includes(stretch.id);
  const isLastStep = safeIndex === COOLDOWN_STRETCHES.length - 1;

  return (
    <section id="etapa-calma" className="coach-shell">
      <SessionProgressHeader
        label={`Estiramiento ${safeIndex + 1} de ${COOLDOWN_STRETCHES.length}`}
        currentStep={safeIndex + 1}
        totalSteps={COOLDOWN_STRETCHES.length}
        onGoHome={onGoHome}
      />

      <CooldownStepCard
        key={stretch.id}
        stretch={stretch}
        isDone={isDone}
        isLastStep={isLastStep}
        canGoPrev={safeIndex > 0}
        onCompleteStep={() => onCompleteCooldownStep(stretch.id)}
        onPrev={() => onSelectCooldown(safeIndex - 1)}
        onNext={() => {
          onCompleteCooldownStep(stretch.id);
          onSelectCooldown(safeIndex + 1);
        }}
        onFinishCooldown={() => {
          onCompleteCooldownStep(stretch.id);
          onFinishCooldown();
        }}
        onAnnounce={onAnnounce}
        onPlayChime={onPlayChime}
      />
    </section>
  );
}
