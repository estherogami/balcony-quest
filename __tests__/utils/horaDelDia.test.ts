import { getHoraDelDia } from "@/lib/utils/horaDelDia";

function atHour(h: number): Date {
  const d = new Date(2026, 5, 1);
  d.setHours(h, 0, 0, 0);
  return d;
}

describe("getHoraDelDia", () => {
  it("5-7 → amanecer", () => {
    expect(getHoraDelDia(atHour(5))).toBe("amanecer");
    expect(getHoraDelDia(atHour(7))).toBe("amanecer");
  });
  it("8-17 → dia", () => {
    expect(getHoraDelDia(atHour(8))).toBe("dia");
    expect(getHoraDelDia(atHour(12))).toBe("dia");
    expect(getHoraDelDia(atHour(17))).toBe("dia");
  });
  it("18-20 → atardecer", () => {
    expect(getHoraDelDia(atHour(18))).toBe("atardecer");
    expect(getHoraDelDia(atHour(20))).toBe("atardecer");
  });
  it("21-4 → noche", () => {
    expect(getHoraDelDia(atHour(21))).toBe("noche");
    expect(getHoraDelDia(atHour(23))).toBe("noche");
    expect(getHoraDelDia(atHour(0))).toBe("noche");
    expect(getHoraDelDia(atHour(4))).toBe("noche");
  });
});
