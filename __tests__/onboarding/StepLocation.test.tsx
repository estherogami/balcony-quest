import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StepLocation } from "@/components/onboarding/StepLocation";

describe("StepLocation", () => {
  it("renderiza opciones de hemisferio", () => {
    render(<StepLocation onNext={vi.fn()} />);
    expect(screen.getByRole("radio", { name: /norte/i })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /sur/i })).toBeInTheDocument();
  });

  it("renderiza input de zona climática", () => {
    render(<StepLocation onNext={vi.fn()} />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("botón deshabilitado si no se selecciona hemisferio", async () => {
    const user = userEvent.setup();
    render(<StepLocation onNext={vi.fn()} />);
    await user.type(screen.getByRole("textbox"), "España");
    expect(screen.getByRole("button", { name: /continuar/i })).toBeDisabled();
  });

  it("botón deshabilitado si zona está vacía", async () => {
    const user = userEvent.setup();
    render(<StepLocation onNext={vi.fn()} />);
    await user.click(screen.getByRole("radio", { name: /norte/i }));
    expect(screen.getByRole("button", { name: /continuar/i })).toBeDisabled();
  });

  it("llama a onNext con { hemisferio, zona } al hacer submit", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<StepLocation onNext={onNext} />);
    await user.click(screen.getByRole("radio", { name: /norte/i }));
    await user.type(screen.getByRole("textbox"), "España mediterránea");
    await user.click(screen.getByRole("button", { name: /continuar/i }));
    expect(onNext).toHaveBeenCalledWith({ hemisferio: "norte", zona: "España mediterránea" });
  });
});
