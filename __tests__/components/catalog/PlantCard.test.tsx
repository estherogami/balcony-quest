import { render, screen } from "@testing-library/react";
import { PlantCard } from "@/components/catalog/PlantCard";
import type { Plant } from "@/lib/types/plant";

const plant: Plant = {
  id: "tomate-cherry",
  nombre: "Tomate cherry",
  emoji: "🍅",
  dificultad: "facil",
  luz: ["sol-pleno"],
  temporadasSiembra: ["primavera", "verano"],
  semanasCiclo: 16,
  descripcionCorta: "Clásico de balcón, da mucho fruto.",
};

describe("PlantCard", () => {
  it("muestra nombre, emoji y descripción", () => {
    render(<PlantCard plant={plant} />);
    expect(screen.getByText("Tomate cherry")).toBeInTheDocument();
    expect(screen.getByText("🍅")).toBeInTheDocument();
    expect(screen.getByText(/clásico de balcón/i)).toBeInTheDocument();
  });

  it("muestra dificultad y semanas de ciclo", () => {
    render(<PlantCard plant={plant} />);
    expect(screen.getByText(/fácil/i)).toBeInTheDocument();
    expect(screen.getByText(/16 sem/)).toBeInTheDocument();
  });

  it("muestra badges de temporada", () => {
    render(<PlantCard plant={plant} />);
    expect(screen.getByText(/primavera/i)).toBeInTheDocument();
    expect(screen.getByText(/verano/i)).toBeInTheDocument();
  });

  it("link apunta a /plant/:id", () => {
    render(<PlantCard plant={plant} />);
    const link = screen.getByRole("link", { name: /tomate cherry/i });
    expect(link).toHaveAttribute("href", "/plant/tomate-cherry");
  });
});
