import { getCrecimiento, semanaActual, isCosecha } from "@/lib/utils/crecimiento";

const WEEK = 7 * 24 * 60 * 60 * 1000;

describe("getCrecimiento", () => {
  it("0 al sembrar", () => {
    const siembra = new Date(2026, 4, 1).toISOString();
    expect(getCrecimiento(siembra, 10, new Date(2026, 4, 1))).toBe(0);
  });

  it("0.5 a mitad del ciclo", () => {
    const start = new Date(2026, 4, 1);
    const siembra = start.toISOString();
    const mitad = new Date(start.getTime() + 5 * WEEK);
    expect(getCrecimiento(siembra, 10, mitad)).toBeCloseTo(0.5, 5);
  });

  it("clamp a 1 cuando supera el ciclo", () => {
    const start = new Date(2026, 4, 1);
    const siembra = start.toISOString();
    const futuro = new Date(start.getTime() + 20 * WEEK);
    expect(getCrecimiento(siembra, 10, futuro)).toBe(1);
  });

  it("clamp a 0 si la fecha es futura", () => {
    const futuro = new Date(2027, 0, 1).toISOString();
    expect(getCrecimiento(futuro, 10, new Date(2026, 0, 1))).toBe(0);
  });
});

describe("semanaActual", () => {
  it("semana 1 al sembrar", () => {
    const siembra = new Date(2026, 4, 1).toISOString();
    expect(semanaActual(siembra, new Date(2026, 4, 1))).toBe(1);
  });
  it("semana 3 tras 2 semanas", () => {
    const start = new Date(2026, 4, 1);
    const siembra = start.toISOString();
    const luego = new Date(start.getTime() + 2 * WEEK);
    expect(semanaActual(siembra, luego)).toBe(3);
  });
});

describe("isCosecha", () => {
  it("true cuando progreso >= 1", () => {
    expect(isCosecha(1)).toBe(true);
    expect(isCosecha(1.5)).toBe(true);
  });
  it("false cuando progreso < 1", () => {
    expect(isCosecha(0.99)).toBe(false);
    expect(isCosecha(0)).toBe(false);
  });
});
