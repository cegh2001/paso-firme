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
import { WARMUP_MOVEMENTS } from "@/modules/routine/domain/routine-catalog";
import type { WarmupMovement } from "@/modules/routine/domain/types";
import type { CoachChimeKind } from "@/modules/session/ports/audio-coach-port";
import { formatCountdown } from "@/modules/session/domain/timer-engine";
import { SessionProgressHeader } from "@/modules/ui/components/SessionProgressHeader";

export interface WarmupStageProps {
  activeIndex: number;
  completedWarmupIds: string[];
  onSelectWarmup: (index: number) => void;
  onCompleteWarmupStep: (warmupId: string) => void;
  onFinishWarmup: () => void;
  onGoHome: () => void;
  onAnnounce: (text: string) => void;
  onPlayChime: (kind: CoachChimeKind) => void;
}

interface WarmupStepCardProps {
  movement: WarmupMovement;
  isDone: boolean;
  isLastStep: boolean;
  canGoPrev: boolean;
  onCompleteStep: () => void;
  onPrev: () => void;
  onNext: () => void;
  onFinishWarmup: () => void;
  onAnnounce: (text: string) => void;
  onPlayChime: (kind: CoachChimeKind) => void;
}

function WarmupStepCard({
  movement,
  isDone,
  isLastStep,
  canGoPrev,
  onCompleteStep,
  onPrev,
  onNext,
  onFinishWarmup,
  onAnnounce,
  onPlayChime,
}: WarmupStepCardProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(
    movement.durationSeconds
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
        callbacksRef.current.onAnnounce(
          "Muy bien. Toca Siguiente cuando estés listo."
        );
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const progressPercent = Math.round(
    ((movement.durationSeconds - remainingSeconds) /
      Math.max(1, movement.durationSeconds)) *
      100
  );

  const handleToggleTimer = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    const baseSeconds =
      remainingSeconds <= 0 ? movement.durationSeconds : remainingSeconds;
    if (remainingSeconds <= 0) {
      setRemainingSeconds(movement.durationSeconds);
    }
    endAtMsRef.current = Date.now() + baseSeconds * 1000;
    onAnnounce(`${movement.title}. ${movement.shortCue}`);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(movement.durationSeconds);
  };

  return (
    <div className="coach-card flex flex-col gap-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          {movement.posture}
        </p>
        <h2 className="mt-1 text-2xl">{movement.title}</h2>
        <p className="mt-2 text-base text-[var(--color-muted)]">
          {movement.shortCue}
        </p>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5 text-center">
        <p className="rest-focus-card__clock" data-testid="warmup-clock">
          {remainingSeconds === 0 ? "Listo" : formatCountdown(remainingSeconds)}
        </p>
        <div className="progress-track mt-3">
          <div
            className="progress-track__fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Sugerencia: {movement.repetitionHint}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {isDone || remainingSeconds === 0 ? (
          <button
            type="button"
            className="btn-primary btn-primary--lg flex-1"
            onClick={isLastStep ? onFinishWarmup : onNext}
          >
            <CheckCircle2 size={20} aria-hidden="true" />
            <span>
              {isLastStep ? "Pasar a ejercicios" : "Siguiente movimiento"}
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
          aria-label={`Escuchar ${movement.title}`}
          onClick={() => onAnnounce(`${movement.title}. ${movement.shortCue}`)}
        >
          <Volume2 size={18} aria-hidden="true" />
          <span>Escuchar</span>
        </button>

        <button
          type="button"
          className="btn-quiet"
          aria-label={`Reiniciar ${movement.title}`}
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
            onClick={isLastStep ? onFinishWarmup : onNext}
          >
            <span>{isLastStep ? "Terminar calentamiento" : "Saltar paso"}</span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="link-typographic border-0 bg-transparent p-0"
          onClick={onFinishWarmup}
        >
          <span>Ir a ejercicios</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function WarmupStage({
  activeIndex,
  completedWarmupIds,
  onSelectWarmup,
  onCompleteWarmupStep,
  onFinishWarmup,
  onGoHome,
  onAnnounce,
  onPlayChime,
}: WarmupStageProps) {
  const safeIndex = Math.max(
    0,
    Math.min(WARMUP_MOVEMENTS.length - 1, activeIndex)
  );
  const movement = WARMUP_MOVEMENTS[safeIndex];
  const isDone = completedWarmupIds.includes(movement.id);
  const isLastStep = safeIndex === WARMUP_MOVEMENTS.length - 1;

  return (
    <section id="etapa-calentamiento" className="coach-shell">
      <SessionProgressHeader
        label={`Calentamiento · Paso ${safeIndex + 1} de ${WARMUP_MOVEMENTS.length}`}
        currentStep={safeIndex + 1}
        totalSteps={WARMUP_MOVEMENTS.length}
        onGoHome={onGoHome}
      />

      <WarmupStepCard
        key={movement.id}
        movement={movement}
        isDone={isDone}
        isLastStep={isLastStep}
        canGoPrev={safeIndex > 0}
        onCompleteStep={() => onCompleteWarmupStep(movement.id)}
        onPrev={() => onSelectWarmup(safeIndex - 1)}
        onNext={() => {
          onCompleteWarmupStep(movement.id);
          onSelectWarmup(safeIndex + 1);
        }}
        onFinishWarmup={() => {
          onCompleteWarmupStep(movement.id);
          onFinishWarmup();
        }}
        onAnnounce={onAnnounce}
        onPlayChime={onPlayChime}
      />
    </section>
  );
}
