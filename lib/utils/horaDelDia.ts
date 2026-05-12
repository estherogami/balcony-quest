import type { HoraDelDia } from "@/lib/types/garden";

export function getHoraDelDia(date: Date = new Date()): HoraDelDia {
  const h = date.getHours();
  if (h >= 5 && h < 8) return "amanecer";
  if (h >= 8 && h < 18) return "dia";
  if (h >= 18 && h < 21) return "atardecer";
  return "noche";
}
