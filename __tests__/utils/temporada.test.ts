import { getTemporadaActual } from "@/lib/utils/temporada";

describe("getTemporadaActual", () => {
  describe("hemisferio norte", () => {
    it("marzo-mayo → primavera", () => {
      expect(getTemporadaActual("norte", new Date(2026, 2, 15))).toBe("primavera");
      expect(getTemporadaActual("norte", new Date(2026, 4, 1))).toBe("primavera");
    });
    it("junio-agosto → verano", () => {
      expect(getTemporadaActual("norte", new Date(2026, 5, 15))).toBe("verano");
      expect(getTemporadaActual("norte", new Date(2026, 7, 31))).toBe("verano");
    });
    it("septiembre-noviembre → otono", () => {
      expect(getTemporadaActual("norte", new Date(2026, 8, 15))).toBe("otono");
      expect(getTemporadaActual("norte", new Date(2026, 10, 1))).toBe("otono");
    });
    it("diciembre-febrero → invierno", () => {
      expect(getTemporadaActual("norte", new Date(2026, 11, 15))).toBe("invierno");
      expect(getTemporadaActual("norte", new Date(2026, 0, 15))).toBe("invierno");
      expect(getTemporadaActual("norte", new Date(2026, 1, 28))).toBe("invierno");
    });
  });

  describe("hemisferio sur", () => {
    it("marzo-mayo → otono", () => {
      expect(getTemporadaActual("sur", new Date(2026, 2, 15))).toBe("otono");
    });
    it("junio-agosto → invierno", () => {
      expect(getTemporadaActual("sur", new Date(2026, 6, 15))).toBe("invierno");
    });
    it("septiembre-noviembre → primavera", () => {
      expect(getTemporadaActual("sur", new Date(2026, 9, 15))).toBe("primavera");
    });
    it("diciembre-febrero → verano", () => {
      expect(getTemporadaActual("sur", new Date(2026, 11, 15))).toBe("verano");
      expect(getTemporadaActual("sur", new Date(2026, 0, 15))).toBe("verano");
    });
  });
});
