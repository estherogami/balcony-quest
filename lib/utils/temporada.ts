import type { Hemisferio } from "@/lib/types/profile";
import type { Temporada } from "@/lib/types/plant";

const NORTE_POR_MES: Temporada[] = [
  "invierno", "invierno",
  "primavera", "primavera", "primavera",
  "verano", "verano", "verano",
  "otono", "otono", "otono",
  "invierno",
];

const OPUESTA: Record<Temporada, Temporada> = {
  primavera: "otono",
  verano: "invierno",
  otono: "primavera",
  invierno: "verano",
};

export function getTemporadaActual(hemisferio: Hemisferio, date: Date = new Date()): Temporada {
  const t = NORTE_POR_MES[date.getMonth()];
  return hemisferio === "norte" ? t : OPUESTA[t];
}
