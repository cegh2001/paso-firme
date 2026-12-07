import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ExerciseVisualPlayer } from "@/modules/visuals/components/ExerciseVisualPlayer";

describe("ExerciseVisualPlayer", () => {
  it("renders accessible biomechanical SVG title, starts auto-playing, and displays short phase cues", async () => {
    const user = userEvent.setup();
    render(
      <ExerciseVisualPlayer
        exerciseId="chair-squat"
        variantId="bodyweight"
        startCue="Inhala y siéntate despacio en la silla"
        effortCue="Exhala y ponte de pie con los talones"
      />
    );

    const svg = screen.getByRole("img", {
      name: /sentadilla asistida en silla/i,
    });
    expect(svg.tagName.toLowerCase()).toBe("svg");

    const faseBadge = screen.getByTestId("visual-phase-label");
    expect(faseBadge).toHaveTextContent("Posición 1 · Inhala");
    expect(screen.getByTestId("visual-phase-cue")).toHaveTextContent(
      "Inhala y siéntate despacio en la silla"
    );

    const pauseButton = screen.getByRole("button", { name: /pausar guía/i });
    expect(pauseButton).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Esfuerzo" }));
    expect(faseBadge).toHaveTextContent("Posición 2 · Exhala");
    expect(screen.getByTestId("visual-phase-cue")).toHaveTextContent(
      "Exhala y ponte de pie con los talones"
    );

    await user.click(screen.getByRole("button", { name: "Inicio" }));
    expect(faseBadge).toHaveTextContent("Posición 1 · Inhala");
  });

  it("toggles guide animation pause/play button state", async () => {
    const user = userEvent.setup();
    render(
      <ExerciseVisualPlayer
        exerciseId="seated-shoulder-press"
        variantId="neutral-grip"
      />
    );

    const pauseButton = screen.getByRole("button", { name: /pausar guía/i });
    expect(pauseButton).toHaveAttribute("aria-pressed", "true");

    await user.click(pauseButton);
    expect(
      screen.getByRole("button", { name: /animar guía/i })
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("updates diagram visual details when switching chest-press variants", () => {
    const { rerender } = render(
      <ExerciseVisualPlayer
        exerciseId="chest-press"
        variantId="wall-pushup"
      />
    );
    expect(screen.getByTestId("diagram-chest-wall")).toHaveAttribute(
      "data-variant",
      "wall-pushup"
    );

    rerender(
      <ExerciseVisualPlayer
        exerciseId="chest-press"
        variantId="floor-press"
      />
    );
    expect(screen.getByTestId("diagram-chest-floor")).toHaveAttribute(
      "data-variant",
      "floor-press"
    );
  });
});
