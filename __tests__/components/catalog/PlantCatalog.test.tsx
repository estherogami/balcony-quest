import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PlantCatalog } from "@/components/catalog/PlantCatalog";
import type { Plant } from "@/lib/types/plant";

const plants: Plant[] = [
  {
    id: "sol",
    nombre: "PlantaSol",
    emoji: "🌞",
    dificultad: "facil",
    luz: ["sol-pleno"],
    temporadasSiembra: ["verano"],
    semanasCiclo: 10,
    descripcionCorta: "Crece feliz al aire libre.",
  },
  {
    id: "sombra",
    nombre: "PlantaSombra",
    emoji: "🌑",
    dificultad: "facil",
    luz: ["sombra"],
    temporadasSiembra: ["invierno"],
    semanasCiclo: 6,
    descripcionCorta: "Vive en penumbra.",
  },
  {
    id: "semi-verano",
    nombre: "PlantaSemiVerano",
    emoji: "🌿",
    dificultad: "facil",
    luz: ["semisombra"],
    temporadasSiembra: ["verano"],
    semanasCiclo: 8,
    descripcionCorta: "Crece con luz suave.",
  },
];

describe("PlantCatalog", () => {
  it("aplica filtros automáticos del perfil (sol-pleno + verano)", () => {
    render(
      <PlantCatalog
        plants={plants}
        tipoBalcon="sol-pleno"
        temporada="verano"
      />
    );
    expect(screen.getByText("PlantaSol")).toBeInTheDocument();
    expect(screen.queryByText("PlantaSombra")).not.toBeInTheDocument();
    expect(screen.queryByText("PlantaSemiVerano")).not.toBeInTheDocument();
  });

  it("toggle 'Ver todas' desactiva los filtros", async () => {
    const user = userEvent.setup();
    render(
      <PlantCatalog
        plants={plants}
        tipoBalcon="sol-pleno"
        temporada="verano"
      />
    );
    await user.click(screen.getByRole("button", { name: /ver todas/i }));
    expect(screen.getByText("PlantaSol")).toBeInTheDocument();
    expect(screen.getByText("PlantaSombra")).toBeInTheDocument();
    expect(screen.getByText("PlantaSemiVerano")).toBeInTheDocument();
  });

  it("muestra estado vacío si los filtros no coinciden con ninguna planta", () => {
    render(
      <PlantCatalog
        plants={plants}
        tipoBalcon="sombra"
        temporada="verano"
      />
    );
    expect(screen.getByText(/no hay plantas/i)).toBeInTheDocument();
  });

  it("muestra indicador de filtros activos", () => {
    render(
      <PlantCatalog
        plants={plants}
        tipoBalcon="sol-pleno"
        temporada="verano"
      />
    );
    expect(screen.getByText(/filtros activos/i)).toBeInTheDocument();
    expect(screen.getByText(/sol pleno/i)).toBeInTheDocument();
    expect(screen.getAllByText(/verano/i).length).toBeGreaterThan(0);
  });
});
