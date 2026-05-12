import { useGardenStore } from "@/lib/store/gardenStore";

beforeEach(() => {
  useGardenStore.setState({ pots: [] });
  localStorage.clear();
});

describe("gardenStore", () => {
  it("initPots crea N macetas vacías", () => {
    useGardenStore.getState().initPots(3);
    const pots = useGardenStore.getState().pots;
    expect(pots).toHaveLength(3);
    expect(pots.map((p) => p.id)).toEqual([0, 1, 2]);
    expect(pots.every((p) => p.plantId === undefined)).toBe(true);
  });

  it("initPots preserva pots existentes cuando el conteo no cambia", () => {
    useGardenStore.setState({
      pots: [
        { id: 0, plantId: "tomate-cherry", fechaSiembra: "2026-04-01" },
        { id: 1 },
      ],
    });
    useGardenStore.getState().initPots(2);
    const pots = useGardenStore.getState().pots;
    expect(pots[0].plantId).toBe("tomate-cherry");
  });

  it("plantar asigna planta y fecha", () => {
    useGardenStore.getState().initPots(2);
    useGardenStore.getState().plantar(0, "tomate-cherry", "2026-05-01T00:00:00Z");
    const pot = useGardenStore.getState().pots.find((p) => p.id === 0);
    expect(pot?.plantId).toBe("tomate-cherry");
    expect(pot?.fechaSiembra).toBe("2026-05-01T00:00:00Z");
  });

  it("vaciar quita la planta y la fecha", () => {
    useGardenStore.getState().initPots(2);
    useGardenStore.getState().plantar(0, "menta");
    useGardenStore.getState().vaciar(0);
    const pot = useGardenStore.getState().pots.find((p) => p.id === 0);
    expect(pot?.plantId).toBeUndefined();
    expect(pot?.fechaSiembra).toBeUndefined();
  });

  it("clearGarden vacía el array", () => {
    useGardenStore.getState().initPots(3);
    useGardenStore.getState().clearGarden();
    expect(useGardenStore.getState().pots).toEqual([]);
  });
});
