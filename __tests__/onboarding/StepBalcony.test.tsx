import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StepBalcony } from "@/components/onboarding/StepBalcony";

describe("StepBalcony", () => {
  it("renderiza las 3 opciones de balcón", () => {
    render(<StepBalcony onNext={vi.fn()} />);
    expect(screen.getByRole("radio", { name: "Sol pleno" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Semisombra" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Sombra" })).toBeInTheDocument();
  });

  it("botón deshabilitado si no hay opción seleccionada", () => {
    render(<StepBalcony onNext={vi.fn()} />);
    expect(screen.getByRole("button", { name: /continuar/i })).toBeDisabled();
  });

  it("llama a onNext con { tipoBalcon } al seleccionar y hacer submit", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<StepBalcony onNext={onNext} />);
    await user.click(screen.getByRole("radio", { name: /sol pleno/i }));
    await user.click(screen.getByRole("button", { name: /continuar/i }));
    expect(onNext).toHaveBeenCalledWith({ tipoBalcon: "sol-pleno" });
  });
});
