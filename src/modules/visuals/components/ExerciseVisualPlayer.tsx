"use client";

import { useEffect, useState, type ComponentType } from "react";
import { Pause, Play } from "lucide-react";
import type { ExerciseId } from "@/modules/routine/domain/types";
import { BicepsCurlDiagram } from "@/modules/visuals/components/diagrams/BicepsCurlDiagram";
import { CalfRaiseDiagram } from "@/modules/visuals/components/diagrams/CalfRaiseDiagram";
import { ChairSquatDiagram } from "@/modules/visuals/components/diagrams/ChairSquatDiagram";
import { OneArmRowDiagram } from "@/modules/visuals/components/diagrams/OneArmRowDiagram";
import { ShoulderPressDiagram } from "@/modules/visuals/components/diagrams/ShoulderPressDiagram";
import { ChestPressDiagram } from "@/modules/visuals/components/diagrams/ChestPressDiagram";
import type {
  DiagramProps,
  VisualPhase,
} from "@/modules/visuals/components/diagrams/diagram-types";

const DIAGRAM_REGISTRY: Record<ExerciseId, ComponentType<DiagramProps>> = {
  "chair-squat": ChairSquatDiagram,
  "seated-shoulder-press": ShoulderPressDiagram,
  "supported-one-arm-row": OneArmRowDiagram,
  "chest-press": ChestPressDiagram,
  "seated-biceps-curl": BicepsCurlDiagram,
  "supported-calf-raise": CalfRaiseDiagram,
};

export interface ExerciseVisualPlayerProps {
  exerciseId: ExerciseId;
  variantId: string;
  startCue?: string;
  effortCue?: string;
}

export function ExerciseVisualPlayer({
  exerciseId,
  variantId,
  startCue,
  effortCue,
}: ExerciseVisualPlayerProps) {
  const [phase, setPhase] = useState<VisualPhase>("start");
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setPhase((prev) => (prev === "start" ? "effort" : "start"));
    }, 2400);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const DiagramComponent = DIAGRAM_REGISTRY[exerciseId];
  const isEffort = phase === "effort";

  return (
    <div className="visual-frame">
      <div className="visual-frame__header">
        <span
          className="visual-phase-badge"
          data-testid="visual-phase-label"
          data-phase={phase}
        >
          {isEffort ? "Posición 2 · Exhala" : "Posición 1 · Inhala"}
        </span>

        <button
          type="button"
          className="btn-quiet"
          aria-pressed={isPlaying}
          onClick={() => setIsPlaying((prev) => !prev)}
        >
          {isPlaying ? (
            <>
              <Pause size={16} aria-hidden="true" />
              <span>Pausar guía</span>
            </>
          ) : (
            <>
              <Play size={16} aria-hidden="true" />
              <span>Animar guía</span>
            </>
          )}
        </button>
      </div>

      <div className="visual-frame__canvas">
        <div key={phase} className="visual-phase-enter">
          <DiagramComponent phase={phase} variantId={variantId} />
        </div>
      </div>

      <div className="visual-frame__controls" role="group" aria-label="Fase del movimiento">
        <button
          type="button"
          className={`phase-tab ${!isEffort ? "is-active" : ""}`}
          aria-pressed={!isEffort}
          onClick={() => {
            setIsPlaying(false);
            setPhase("start");
          }}
        >
          Inicio
        </button>
        <button
          type="button"
          className={`phase-tab ${isEffort ? "is-active" : ""}`}
          aria-pressed={isEffort}
          onClick={() => {
            setIsPlaying(false);
            setPhase("effort");
          }}
        >
          Esfuerzo
        </button>
      </div>

      <div className="breathing-guide" aria-live="polite">
        <div
          className={`breathing-guide__bar ${isEffort ? "is-exhale" : "is-inhale"}`}
        />
        <p className="breathing-guide__text" data-testid="visual-phase-cue">
          {isEffort
            ? (effortCue ?? "Exhala suave al empujar o subir — nunca aguantes el aire.")
            : (startCue ?? "Inhala tranquilo al bajar de forma controlada.")}
        </p>
      </div>
    </div>
  );
}
