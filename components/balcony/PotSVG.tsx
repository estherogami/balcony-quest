"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { PLANTS } from "@/lib/data/plants";
import { PlantSprite } from "./PlantSprite";
import { getCrecimiento, isCosecha, semanaActual } from "@/lib/utils/crecimiento";
import type { Pot } from "@/lib/types/garden";

interface Props {
  pot: Pot;
  onClick: (potId: number) => void;
}

export function PotSVG({ pot, onClick }: Props) {
  const router = useRouter();
  const plant = pot.plantId ? PLANTS.find((p) => p.id === pot.plantId) : undefined;
  const progress = plant && pot.fechaSiembra
    ? getCrecimiento(pot.fechaSiembra, plant.semanasCiclo)
    : 0;
  const cosecha = isCosecha(progress);
  const semana = plant && pot.fechaSiembra ? semanaActual(pot.fechaSiembra) : 0;

  const handleClick = () => {
    if (plant) {
      router.push(`/plant/${plant.id}`);
    } else {
      onClick(pot.id);
    }
  };

  const label = plant
    ? `${plant.nombre} (semana ${semana}${cosecha ? ", lista para cosechar" : ""})`
    : "Plantar en esta maceta";

  return (
    <motion.button
      onClick={handleClick}
      aria-label={label}
      title={label}
      className="group relative flex flex-col items-center justify-end rounded-2xl bg-transparent p-0 border-0 cursor-pointer"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative h-32 w-24 flex items-end justify-center">
        {plant && (
          <div className="absolute bottom-7 left-0 right-0 flex justify-center">
            <PlantSprite plantId={plant.id} progress={progress} width={88} />
          </div>
        )}

        {cosecha && (
          <motion.div
            className="absolute inset-0 rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.2, 0.55, 0.2] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            style={{
              background:
                "radial-gradient(circle at 50% 60%, rgba(249,228,161,0.6), transparent 65%)",
            }}
            aria-hidden
          />
        )}

        <svg
          viewBox="0 0 80 50"
          className="absolute bottom-0 h-12 w-20 drop-shadow-[0_3px_2px_rgba(0,0,0,0.12)]"
          aria-hidden
        >
          <ellipse cx="40" cy="48" rx="36" ry="3" fill="rgba(0,0,0,0.12)" />
          <path
            d="M10 14 L70 14 L62 46 Q40 50 18 46 Z"
            fill="#c4a882"
            stroke="#a0835a"
            strokeWidth="1.5"
          />
          <ellipse cx="40" cy="14" rx="30" ry="4" fill="#7a5a3a" />
          <ellipse cx="40" cy="14" rx="26" ry="2.5" fill="#5a3e22" />
        </svg>

        {!plant && (
          <motion.span
            className="absolute bottom-14 text-tierra-dark/70 text-2xl select-none pointer-events-none"
            aria-hidden
            animate={{ y: [0, -2, 0], opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          >
            +
          </motion.span>
        )}
      </div>

      {plant && (
        <span className="mt-1 max-w-[6rem] truncate font-body text-xs text-tierra-dark">
          {plant.nombre}
        </span>
      )}
    </motion.button>
  );
}
