import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { InMemorySessionRepository } from "@/modules/session/adapters/in-memory-session-repository";
import type { ClockPort } from "@/modules/session/ports/clock-port";
import { RoutineAppShell } from "@/modules/ui/components/RoutineAppShell";

const fixedClock: ClockPort = {
  now: () => 1_765_000_000_000,
  todayIso: () => "2026-12-06",
};

describe("RoutineAppShell integration", () => {
  it("persists large text toggle, completes a set and saves the session into history", async () => {
    const user = userEvent.setup();
    const repo = new InMemorySessionRepository();

    render(<RoutineAppShell repository={repo} clock={fixedClock} />);

    expect(screen.getByTestId("empty-history-state")).toHaveTextContent(
      "Aún no hay sesiones guardadas"
    );

    const textButton = screen.getByRole("button", { name: /texto grande/i });
    await user.click(textButton);
    expect(repo.getLargeText()).toBe(true);
    expect(document.documentElement.dataset.textScale).toBe("large");

    await user.click(
      screen.getByRole("button", { name: /registrar serie 1/i })
    );
    await user.click(
      screen.getByRole("button", { name: /revisé mis pies al terminar/i })
    );
    await user.click(
      screen.getByRole("button", { name: /guardar sesión/i })
    );

    expect(repo.listSessions()).toHaveLength(1);
    expect(screen.getByTestId("session-history-list")).toHaveTextContent(
      "2026-12-06"
    );
    expect(screen.getByTestId("session-saved-banner")).toHaveTextContent(
      "Sesión registrada"
    );
  });
});
