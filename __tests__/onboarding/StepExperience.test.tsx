import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StepExperience } from "@/components/onboarding/StepExperience";

describe("StepExperience", () => {
  it("renderiza las 3 opciones de experiencia", () => {
    render(<StepExperience onNext={vi.fn()} />);
    expect(screen.getByRole("radio", { name: /primera vez/i })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /algo de experiencia/i })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /pulgar verde/i })).toBeInTheDocument();
  });

  it("botón deshabilitado si no hay selección", () => {
    render(<StepExperience onNext={vi.fn()} />);
    expect(screen.getByRole("button", { name: /empezar/i })).toBeDisabled();
  });

  it("llama a onNext con { experiencia } al seleccionar y hacer submit", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    render(<StepExperience onNext={onNext} />);
    await user.click(screen.getByRole("radio", { name: /pulgar verde/i }));
    await user.click(screen.getByRole("button", { name: /empezar/i }));
    expect(onNext).toHaveBeenCalledWith({ experiencia: "pulgar-verde" });
  });
});
