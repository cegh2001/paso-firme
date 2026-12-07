import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { InMemorySessionRepository } from "@/modules/session/adapters/in-memory-session-repository";
import { SilentAudioCoach } from "@/modules/session/adapters/silent-audio-coach";
import { useGuidedSession } from "@/modules/session/hooks/use-guided-session";
import type { ClockPort } from "@/modules/session/ports/clock-port";
import { ExerciseWorkbench } from "@/modules/ui/components/ExerciseWorkbench";

const fixedClock: ClockPort = {
  now: () => 1_765_000_000_000,
  todayIso: () => "2026-12-06",
};

function WorkbenchHarness() {
  const session = useGuidedSession({
    repository: new InMemorySessionRepository(),
    clock: fixedClock,
    audioCoach: new SilentAudioCoach(),
  });

  return (
    <ExerciseWorkbench
      prescription={session.state.prescription}
      activeExerciseIndex={session.state.activeExerciseIndex}
      exerciseLogs={session.state.exerciseLogs}
      restTimer={session.state.restTimer}
      restSnapshot={session.restSnapshot}
      onSelectExercise={session.selectExercise}
      onSelectVariant={session.setExerciseVariant}
      onAdjustWeight={session.adjustWeight}
      onSetEffort={session.setExerciseEffort}
      onCompleteSet={session.completeSet}
      onUndoSet={session.undoSet}
      onStartRest={session.startRestTimer}
      onPauseRest={session.pauseRestTimer}
      onResumeRest={session.resumeRestTimer}
      onClearRest={session.clearRestTimer}
      onFinishExercises={() => session.setStage("cooldown")}
      onGoHome={() => session.setStage("home")}
      onAnnounce={session.announce}
    />
  );
}

describe("ExerciseWorkbench", () => {
  it("switches variants, adjusts weight inside collapsible details, enters focused rest mode, and advances", async () => {
    const user = userEvent.setup();
    render(<WorkbenchHarness />);

    await user.click(
      screen.getByRole("button", { name: /4\. pecho y tríceps/i })
    );
    expect(
      screen.getByRole("heading", {
        name: /flexiones en pared o press de pecho en el piso/i,
      })
    ).toHaveTextContent("Flexiones en pared");

    await user.click(
      screen.getByRole("button", { name: /opción a: en piso/i })
    );
    expect(screen.getByTestId("diagram-chest-floor")).toHaveAttribute(
      "data-variant",
      "floor-press"
    );

    expect(screen.queryByTestId("current-weight-display")).toBeNull();
    await user.click(
      screen.getByRole("button", { name: /ver técnica y ajustes/i })
    );
    await user.click(
      screen.getByRole("button", { name: /aumentar peso/i })
    );
    expect(screen.getByTestId("current-weight-display")).toHaveTextContent(
      "0.5 kg"
    );

    await user.click(
      screen.getByRole("button", { name: /registrar serie 1/i })
    );
    expect(
      screen.queryByRole("navigation", { name: /selector de ejercicios/i })
    ).toBeNull();
    expect(screen.getByTestId("rest-timer-clock")).toHaveTextContent("01:15");
    expect(screen.getByTestId("completed-sets-status")).toHaveTextContent(
      "1 de 2 series completadas"
    );

    await user.click(
      screen.getByRole("button", { name: /listo, seguir con serie 2/i })
    );
    await user.click(
      screen.getByRole("button", { name: /registrar serie 2/i })
    );
    await user.click(
      screen.getByRole("button", { name: /siguiente ejercicio/i })
    );
    expect(
      screen.getByRole("heading", { name: /curl de bíceps sentado/i })
    ).toHaveTextContent("Curl de bíceps sentado");
  });
});
