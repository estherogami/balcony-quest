import type { TipoBalcon } from "./profile";

export type Temporada = "primavera" | "verano" | "otono" | "invierno";
export type Dificultad = "facil" | "medio" | "dificil";

export interface Plant {
  id: string;
  nombre: string;
  emoji: string;
  dificultad: Dificultad;
  luz: TipoBalcon[];
  temporadasSiembra: Temporada[];
  semanasCiclo: number;
  descripcionCorta: string;
}
