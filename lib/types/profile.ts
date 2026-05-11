export type Hemisferio = "norte" | "sur";
export type TipoBalcon = "sol-pleno" | "semisombra" | "sombra";
export type Experiencia = "primera-vez" | "algo-experiencia" | "pulgar-verde";
export type NumMacetas = 1 | 2 | 3 | 4 | 5 | 6;

export interface Profile {
  nombre: string;
  hemisferio: Hemisferio;
  zona: string;
  tipoBalcon: TipoBalcon;
  numMacetas: NumMacetas;
  experiencia: Experiencia;
}
