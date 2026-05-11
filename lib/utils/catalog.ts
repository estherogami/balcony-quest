import type { Plant, Temporada } from "@/lib/types/plant";
import type { TipoBalcon } from "@/lib/types/profile";

interface FilterArgs {
  tipoBalcon?: TipoBalcon;
  temporada?: Temporada;
}

export function filterPlants(plants: Plant[], { tipoBalcon, temporada }: FilterArgs): Plant[] {
  return plants.filter((p) => {
    if (tipoBalcon && !p.luz.includes(tipoBalcon)) return false;
    if (temporada && !p.temporadasSiembra.includes(temporada)) return false;
    return true;
  });
}
