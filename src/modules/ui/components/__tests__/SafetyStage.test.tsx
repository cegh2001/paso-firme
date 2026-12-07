import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useState } from "react";
import { evaluateSafetyReadiness } from "@/modules/routine/domain/safety-policy";
import { SafetyStage } from "@/modules/ui/components/SafetyStage";

function SafetyStageHarness() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [preGlucose, setPreGlucose] = useState<number | null>(null);

  const toggle = (id: string) =>
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

  const readiness = evaluateSafetyReadiness(checkedIds, preGlucose);

  return (
    <SafetyStage
      checkedSafetyIds={checkedIds}
      preGlucoseMgDl={preGlucose}
      readiness={readiness}
      onToggleCheck={toggle}
      onChangePreGlucose={setPreGlucose}
    />
  );
}

describe("SafetyStage", () => {
  it("blocks start until mandatory precautions are checked and blocks hypoglycemia under 70 mg/dL", async () => {
    const user = userEvent.setup();
    render(<SafetyStageHarness />);

    expect(screen.getByTestId("safety-readiness-banner")).toHaveTextContent(
      "Confirma las verificaciones obligatorias"
    );

    await user.click(
      screen.getByRole("button", {
        name: /calzado deportivo, medias sin costuras/i,
      })
    );
    await user.click(
      screen.getByRole("button", {
        name: /silla firme contra la pared/i,
      })
    );
    await user.click(
      screen.getByRole("button", {
        name: /agua y carbohidrato rápido/i,
      })
    );

    expect(screen.getByTestId("safety-readiness-banner")).toHaveTextContent(
      "Listo para calentar con seguridad"
    );

    const glucoseInput = screen.getByLabelText(/glucosa antes de entrenar/i);
    await user.type(glucoseInput, "65");

    expect(screen.getByTestId("glucose-status-alert")).toHaveTextContent(
      "Glucosa baja: no entrenes todavía"
    );
    expect(screen.getByTestId("safety-readiness-banner")).toHaveTextContent(
      "Glucosa baja"
    );

    await user.clear(glucoseInput);
    await user.type(glucoseInput, "132");

    expect(screen.getByTestId("glucose-status-alert")).toHaveTextContent(
      "Rango seguro para entrenar"
    );
    expect(screen.getByTestId("safety-readiness-banner")).toHaveTextContent(
      "Listo para calentar con seguridad"
    );
  });
});
