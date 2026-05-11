import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StepPots } from "@/components/onboarding/StepPots";

describe("StepPots", () => {
  it("renderiza los botones del 1 al 6", () => {
    render(<StepPots onNext={vi.fn()} />);
    for (let i = 1; i <= 6; i++) {
      expect(screen.getByRole("radio", { name: String(i) })).toBeInTheDocument();
    }
  });

  it("botón continuar deshabilitado si no hay selección", () => {
    render(<StepPots onNext={vi.fn()} />);
    expect(screen.getByRole("button", { name: /continuar/i })).toBeDisabled();
  });

  it("llama a onNext con { numMacetas } al seleccionar y hacer submit", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<StepPots onNext={onNext} />);
    await user.click(screen.getByRole("radio", { name: "3" }));
    await user.click(screen.getByRole("button", { name: /continuar/i }));
    expect(onNext).toHaveBeenCalledWith({ numMacetas: 3 });
  });
});
