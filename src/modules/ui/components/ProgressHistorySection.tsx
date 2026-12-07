"use client";

import { useState } from "react";
import { ArrowLeft, Footprints, Trash2 } from "lucide-react";
import type {
  RestDayAdvice,
  SessionSummaryRecord,
} from "@/modules/routine/domain/types";

export interface ProgressHistorySectionProps {
  history: SessionSummaryRecord[];
  restDayAdvice: RestDayAdvice;
  onClearHistory: () => void;
  onGoHome: () => void;
}

export function ProgressHistorySection({
  history,
  restDayAdvice,
  onClearHistory,
  onGoHome,
}: ProgressHistorySectionProps) {
  const [confirmingClear, setConfirmingClear] = useState(false);

  return (
    <section id="historial" className="coach-shell">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="stage-head__num">Registro local</span>
          <h2 className="text-2xl">Historial y días de descanso</h2>
        </div>

        <button type="button" className="btn-quiet" onClick={onGoHome}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Volver al inicio</span>
        </button>
      </div>

      <div className="mb-6 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
        <div className="flex items-start gap-3">
          <Footprints
            size={20}
            className="mt-0.5 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Complemento para los días sin pesas</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--color-muted)]">
              {restDayAdvice.activeRecoveryOptions.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {history.length === 0 ? (
        <div
          className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-5"
          data-testid="empty-history-state"
        >
          <p className="font-semibold">Aún no hay sesiones guardadas</p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Al terminar tu primera rutina y pulsar «Guardar sesión», aparecerán
            aquí las fechas y series cumplidas.
          </p>
        </div>
      ) : (
        <div className="coach-card">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-base font-semibold tabular-nums">
              {history.length}{" "}
              {history.length === 1 ? "sesión guardada" : "sesiones guardadas"}
            </p>

            {confirmingClear ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-[var(--color-danger)]">
                  ¿Seguro que quieres borrar el historial?
                </span>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    onClearHistory();
                    setConfirmingClear(false);
                  }}
                >
                  <span>Sí, borrar historial</span>
                </button>
                <button
                  type="button"
                  className="btn-quiet"
                  onClick={() => setConfirmingClear(false)}
                >
                  <span>Cancelar</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-quiet"
                onClick={() => setConfirmingClear(true)}
              >
                <Trash2 size={18} aria-hidden="true" />
                <span>Limpiar historial</span>
              </button>
            )}
          </div>

          <ul
            className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]"
            data-testid="session-history-list"
          >
            {history.slice(0, 10).map((session) => {
              const setsDone = session.exercises.reduce(
                (sum, item) => sum + item.completedSets,
                0
              );
              return (
                <li
                  key={session.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div>
                    <span className="font-semibold tabular-nums">
                      {session.dateIso}
                    </span>
                    <span className="ml-2 text-[var(--color-muted)]">
                      · {session.phaseLabel}
                    </span>
                    {session.notes && (
                      <p className="text-sm text-[var(--color-muted)]">
                        {session.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 tabular-nums text-[var(--color-muted)]">
                    <span>
                      {setsDone === 1 ? "1 serie" : `${setsDone} series`}
                    </span>
                    {session.postGlucoseMgDl !== null && (
                      <span>Glucosa: {session.postGlucoseMgDl} mg/dL</span>
                    )}
                    <span>
                      Pies:{" "}
                      {session.feetCheckedAfter ? "revisados" : "pendiente"}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
