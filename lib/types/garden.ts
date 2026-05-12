export interface Pot {
  id: number;
  plantId?: string;
  fechaSiembra?: string;
}

export type HoraDelDia = "amanecer" | "dia" | "atardecer" | "noche";
