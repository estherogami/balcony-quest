import { filterPlants } from "@/lib/utils/catalog";
import type { Plant } from "@/lib/types/plant";

const plants: Plant[] = [
  {
    id: "a",
    nombre: "Sol-Verano",
    emoji: "🌞",
    dificultad: "facil",
    luz: ["sol-pleno"],
    temporadasSiembra: ["primavera", "verano"],
    semanasCiclo: 10,
    descripcionCorta: "x",
  },
  {
    id: "b",
    nombre: "Semisombra-Otono",
    emoji: "🍃",
    dificultad: "facil",
    luz: ["semisombra"],
    temporadasSiembra: ["otono"],
    semanasCiclo: 8,
    descripcionCorta: "x",
  },
  {
    id: "c",
    nombre: "Multi-luz-todo-año",
    emoji: "🌿",
    dificultad: "medio",
    luz: ["sol-pleno", "semisombra"],
    temporadasSiembra: ["primavera", "verano", "otono", "invierno"],
    semanasCiclo: 12,
    descripcionCorta: "x",
  },
];

describe("filterPlants", () => {
  it("filtra por tipo de balcón (incluye plantas compatibles)", () => {
    const result = filterPlants(plants, { tipoBalcon: "sol-pleno" });
    expect(result.map((p) => p.id)).toEqual(["a", "c"]);
  });

  it("filtra por temporada", () => {
    const result = filterPlants(plants, { temporada: "otono" });
    expect(result.map((p) => p.id)).toEqual(["b", "c"]);
  });

  it("combina filtros tipoBalcon + temporada (AND)", () => {
    const result = filterPlants(plants, { tipoBalcon: "sol-pleno", temporada: "verano" });
    expect(result.map((p) => p.id)).toEqual(["a", "c"]);
  });

  it("sin filtros devuelve todas las plantas", () => {
    expect(filterPlants(plants, {})).toHaveLength(3);
  });

  it("devuelve array vacío si nada coincide", () => {
    const result = filterPlants(plants, { tipoBalcon: "sombra", temporada: "invierno" });
    expect(result).toEqual([]);
  });
});
