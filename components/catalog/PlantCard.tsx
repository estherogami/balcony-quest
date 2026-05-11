import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Plant, Temporada } from "@/lib/types/plant";

const TEMPORADA_LABEL: Record<Temporada, string> = {
  primavera: "Primavera",
  verano: "Verano",
  otono: "Otoño",
  invierno: "Invierno",
};

interface Props {
  plant: Plant;
}

export function PlantCard({ plant }: Props) {
  return (
    <Link
      href={`/plant/${plant.id}`}
      className="card flex flex-col gap-3 hover:border-verde-menta transition-colors"
      aria-label={plant.nombre}
    >
      <div className="flex items-center gap-3">
        <span className="text-4xl" aria-hidden>
          {plant.emoji}
        </span>
        <div className="flex flex-col">
          <h3 className="font-display text-lg font-semibold text-tierra-dark">
            {plant.nombre}
          </h3>
          <span className="font-body text-xs text-tierra-dark/70">
            {plant.dificultad === "facil" && "Fácil"}
            {plant.dificultad === "medio" && "Dificultad media"}
            {plant.dificultad === "dificil" && "Difícil"}
            {" · "}
            {plant.semanasCiclo} sem
          </span>
        </div>
      </div>

      <p className="font-body text-sm text-tierra-dark">{plant.descripcionCorta}</p>

      <div className="flex flex-wrap gap-1.5">
        {plant.temporadasSiembra.map((t) => (
          <Badge key={t} variant={t}>
            {TEMPORADA_LABEL[t]}
          </Badge>
        ))}
      </div>
    </Link>
  );
}
