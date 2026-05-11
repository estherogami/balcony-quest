import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StepName } from "@/components/onboarding/StepName";

describe("StepName", () => {
  it("renderiza un input de texto", () => {
    render(<StepName onNext={vi.fn()} />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("el botón continuar está deshabilitado con input vacío", () => {
    render(<StepName onNext={vi.fn()} />);
    expect(screen.getByRole("button", { name: /continuar/i })).toBeDisabled();
  });

  it("el botón continuar se habilita al escribir", async () => {
    const user = userEvent.setup();
    render(<StepName onNext={vi.fn()} />);
    await user.type(screen.getByRole("textbox"), "Esther");
    expect(screen.getByRole("button", { name: /continuar/i })).not.toBeDisabled();
  });

  it("llama a onNext con { nombre } al hacer submit", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<StepName onNext={onNext} />);
    await user.type(screen.getByRole("textbox"), "Esther");
    await user.click(screen.getByRole("button", { name: /continuar/i }));
    expect(onNext).toHaveBeenCalledWith({ nombre: "Esther" });
  });
});
