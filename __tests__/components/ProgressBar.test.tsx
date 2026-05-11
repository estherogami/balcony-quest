import { render, screen } from "@testing-library/react";
import { ProgressBar } from "@/components/ui/ProgressBar";

describe("ProgressBar", () => {
  it("muestra el label cuando se pasa", () => {
    render(<ProgressBar value={50} label="Semana 8 de 16" />);
    expect(screen.getByText("Semana 8 de 16")).toBeInTheDocument();
  });

  it("no muestra label si no se pasa", () => {
    const { container } = render(<ProgressBar value={50} />);
    expect(container.querySelector("[data-testid='progress-label']")).toBeNull();
  });

  it("la barra de progreso tiene el ancho correcto al 50%", () => {
    const { container } = render(<ProgressBar value={50} />);
    const bar = container.querySelector("[data-testid='progress-fill']");
    expect(bar).toHaveStyle({ width: "50%" });
  });

  it("value=0 deja la barra vacía", () => {
    const { container } = render(<ProgressBar value={0} />);
    const bar = container.querySelector("[data-testid='progress-fill']");
    expect(bar).toHaveStyle({ width: "0%" });
  });

  it("value=100 llena la barra completa", () => {
    const { container } = render(<ProgressBar value={100} />);
    const bar = container.querySelector("[data-testid='progress-fill']");
    expect(bar).toHaveStyle({ width: "100%" });
  });
});
