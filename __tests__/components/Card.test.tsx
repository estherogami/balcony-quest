import { render, screen } from "@testing-library/react";
import { Card } from "@/components/ui/Card";

describe("Card", () => {
  it("renderiza el contenido children", () => {
    render(<Card>Contenido de la card</Card>);
    expect(screen.getByText("Contenido de la card")).toBeInTheDocument();
  });

  it("aplica className adicional cuando se pasa", () => {
    render(<Card className="mi-clase">Texto</Card>);
    expect(screen.getByText("Texto").closest("div")).toHaveClass("mi-clase");
  });

  it("tiene la clase base de card", () => {
    render(<Card>Texto</Card>);
    expect(screen.getByText("Texto").closest("div")).toHaveClass("card");
  });
});
