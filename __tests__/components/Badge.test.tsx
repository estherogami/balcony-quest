import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/Badge";

describe("Badge", () => {
  it("renderiza el texto del children", () => {
    render(<Badge variant="tomate">Tomate</Badge>);
    expect(screen.getByText("Tomate")).toBeInTheDocument();
  });

  it("aplica clase de variante tomate", () => {
    render(<Badge variant="tomate">Tomate</Badge>);
    expect(screen.getByText("Tomate")).toHaveClass("badge-tomate");
  });

  it("aplica clase de variante hierba", () => {
    render(<Badge variant="hierba">Hierba</Badge>);
    expect(screen.getByText("Hierba")).toHaveClass("badge-hierba");
  });

  it("aplica clase de variante flor", () => {
    render(<Badge variant="flor">Flor</Badge>);
    expect(screen.getByText("Flor")).toHaveClass("badge-flor");
  });

  it("aplica clase de temporada primavera", () => {
    render(<Badge variant="primavera">Primavera</Badge>);
    expect(screen.getByText("Primavera")).toHaveClass("badge-primavera");
  });

  it("tiene la clase base de badge", () => {
    render(<Badge variant="tomate">X</Badge>);
    expect(screen.getByText("X")).toHaveClass("badge");
  });
});
