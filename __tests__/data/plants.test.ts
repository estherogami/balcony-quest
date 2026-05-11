import { PLANTS } from "@/lib/data/plants";

describe("PLANTS data seed", () => {
  it("incluye al menos las 4 plantas confirmadas", () => {
    const ids = PLANTS.map((p) => p.id);
    expect(ids).toContain("tomate-cherry");
    expect(ids).toContain("shiso");
    expect(ids).toContain("lavanda");
    expect(ids).toContain("mini-girasoles");
  });

  it("todas las plantas tienen campos requeridos válidos", () => {
    for (const p of PLANTS) {
      expect(p.id).toMatch(/^[a-z0-9-]+$/);
      expect(p.nombre.length).toBeGreaterThan(0);
      expect(p.emoji.length).toBeGreaterThan(0);
      expect(["facil", "medio", "dificil"]).toContain(p.dificultad);
      expect(p.luz.length).toBeGreaterThan(0);
      expect(p.temporadasSiembra.length).toBeGreaterThan(0);
      expect(p.semanasCiclo).toBeGreaterThan(0);
      expect(p.descripcionCorta.length).toBeGreaterThan(0);
    }
  });

  it("no hay ids duplicados", () => {
    const ids = PLANTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
