import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { InMemorySessionRepository } from "@/modules/session/adapters/in-memory-session-repository";
import { SilentAudioCoach } from "@/modules/session/adapters/silent-audio-coach";
import type { ClockPort } from "@/modules/session/ports/clock-port";
import { RoutineAppShell } from "@/modules/ui/components/RoutineAppShell";

const fixedClock: ClockPort = {
  now: () => 1_765_000_000_000,
  todayIso: () => "2026-12-06",
};

describe("RoutineAppShell guided flow", () => {
  it("guides the user one screen at a time from home through warmup, exercises, cooldown, summary, and safe history clearing", async () => {
    const user = userEvent.setup();
    const repo = new InMemorySessionRepository();
    const coach = new SilentAudioCoach();

    render(
      <RoutineAppShell
        repository={repo}
        clock={fixedClock}
        audioCoach={coach}
      />
    );

    expect(
      screen.getByRole("button", { name: /empezar rutina/i })
    ).toHaveTextContent("Empezar rutina");
    expect(screen.queryByTestId("empty-history-state")).toBeNull();

    await user.click(screen.getByRole("button", { name: /texto grande/i }));
    expect(repo.getLargeText()).toBe(true);
    expect(document.documentElement.dataset.textScale).toBe("large");

    await user.click(screen.getByRole("button", { name: /voz: sí/i }));
    expect(repo.getVoiceEnabled()).toBe(false);
    await user.click(screen.getByRole("button", { name: /voz: no/i }));
    expect(repo.getVoiceEnabled()).toBe(true);

    await user.click(screen.getByRole("button", { name: /empezar rutina/i }));
    expect(screen.getByTestId("stage-progress-label")).toHaveTextContent(
      "Calentamiento · Paso 1 de 4"
    );

    await user.click(screen.getByRole("button", { name: /ir a ejercicios/i }));
    expect(screen.getByTestId("stage-progress-label")).toHaveTextContent(
      "Ejercicio 1 de 6"
    );

    await user.click(
      screen.getByRole("button", { name: /registrar serie 1/i })
    );
    expect(coach.spoken).toContain("Serie completada. Descansa un momento.");

    await user.click(
      screen.getByRole("button", { name: /listo, seguir con serie 2/i })
    );
    await user.click(
      screen.getByRole("button", { name: /pasar a estiramientos/i })
    );
    expect(screen.getByTestId("stage-progress-label")).toHaveTextContent(
      "Estiramiento 1 de 3"
    );

    await user.click(
      screen.getByRole("button", { name: /ir a guardar/i })
    );
    await user.click(
      screen.getByRole("checkbox", { name: /revisé mis pies al terminar/i })
    );
    await user.click(
      screen.getByRole("button", { name: /guardar sesión/i })
    );

    expect(repo.listSessions()).toHaveLength(1);
    expect(screen.getByTestId("session-saved-banner")).toHaveTextContent(
      "Sesión registrada"
    );

    await user.click(screen.getByRole("button", { name: /ver historial/i }));
    expect(screen.getByTestId("session-history-list")).toHaveTextContent(
      "2026-12-06"
    );
    expect(screen.getByTestId("session-history-list")).toHaveTextContent(
      "1 serie"
    );
    expect(screen.getByTestId("session-history-list")).not.toHaveTextContent(
      "1 series"
    );

    await user.click(
      screen.getByRole("button", { name: /limpiar historial/i })
    );
    expect(repo.listSessions()).toHaveLength(1);

    await user.click(
      screen.getByRole("button", { name: /sí, borrar historial/i })
    );
    expect(repo.listSessions()).toEqual([]);
    expect(screen.getByTestId("empty-history-state")).toHaveTextContent(
      "Aún no hay sesiones guardadas"
    );
  });
});
