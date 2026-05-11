"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PlantCard } from "./PlantCard";
import { filterPlants } from "@/lib/utils/catalog";
import type { Plant, Temporada } from "@/lib/types/plant";
import type { TipoBalcon } from "@/lib/types/profile";

const LUZ_LABEL: Record<TipoBalcon, string> = {
  "sol-pleno": "Sol pleno",
  semisombra: "Semisombra",
  sombra: "Sombra",
};

const TEMPORADA_LABEL: Record<Temporada, string> = {
  primavera: "Primavera",
  verano: "Verano",
  otono: "Otoño",
  invierno: "Invierno",
};

interface Props {
  plants: Plant[];
  tipoBalcon: TipoBalcon;
  temporada: Temporada;
}

export function PlantCatalog({ plants, tipoBalcon, temporada }: Props) {
  const [showAll, setShowAll] = useState(false);

  const filtered = showAll
    ? plants
    : filterPlants(plants, { tipoBalcon, temporada });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-body text-sm text-tierra-dark">
            {showAll ? "Mostrando todas las plantas" : "Filtros activos:"}
          </span>
          {!showAll && (
            <>
              <span className="badge badge-hierba">{LUZ_LABEL[tipoBalcon]}</span>
              <span className={`badge badge-${temporada}`}>
                {TEMPORADA_LABEL[temporada]}
              </span>
            </>
          )}
        </div>
        <Button
          variant={showAll ? "primary" : "ghost"}
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? "Aplicar filtros" : "Ver todas"}
        </Button>
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center">
          <p className="font-body text-tierra-dark">
            No hay plantas que coincidan con tu balcón en esta temporada. Prueba con
            &ldquo;Ver todas&rdquo; para explorar el catálogo completo.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <PlantCard key={p.id} plant={p} />
          ))}
        </div>
      )}
    </div>
  );
}
