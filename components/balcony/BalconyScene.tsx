"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useGardenStore } from "@/lib/store/gardenStore";
import { SkyLayer } from "./SkyLayer";
import { PotSVG } from "./PotSVG";
import type { HoraDelDia } from "@/lib/types/garden";
import type { TipoBalcon } from "@/lib/types/profile";

interface Props {
  numMacetas: number;
  tipoBalcon: TipoBalcon;
  hora: HoraDelDia;
  onPlantar?: (potId: number) => void;
}

export function BalconyScene({ numMacetas, tipoBalcon, hora, onPlantar }: Props) {
  const pots = useGardenStore((s) => s.pots);
  const initPots = useGardenStore((s) => s.initPots);

  useEffect(() => {
    if (pots.length !== numMacetas) initPots(numMacetas);
  }, [numMacetas, pots.length, initPots]);

  const visiblePots =
    pots.length === numMacetas
      ? pots
      : Array.from({ length: numMacetas }, (_, i) => ({ id: i }));

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border-2 border-tierra shadow-sm">
      <SkyLayer hora={hora} />

      <div className="relative aspect-5/3 w-full">
        <FloatingClouds hora={hora} tipoBalcon={tipoBalcon} />

        <div className="absolute inset-x-4 bottom-0 top-1/2 flex items-end justify-center pb-2">
          <motion.div
            className="grid w-full max-w-2xl gap-2 sm:gap-4"
            style={{
              gridTemplateColumns: `repeat(${Math.min(numMacetas, 3)}, minmax(0, 1fr))`,
            }}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {visiblePots.map((pot) => (
              <div key={pot.id} className="flex justify-center">
                <PotSVG pot={pot} onClick={(id) => onPlantar?.(id)} />
              </div>
            ))}
          </motion.div>
        </div>

        <Railing />
        <Floor />
      </div>
    </div>
  );
}

function Railing() {
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-12 h-10 w-full"
      aria-hidden
    >
      <rect x="0" y="0" width="400" height="6" fill="#a0835a" />
      <rect x="0" y="32" width="400" height="6" fill="#a0835a" />
      {Array.from({ length: 26 }, (_, i) => (
        <rect
          key={i}
          x={4 + i * 15}
          y="6"
          width="3"
          height="26"
          fill="#a0835a"
          rx="1"
        />
      ))}
    </svg>
  );
}

function Floor() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-b from-[#d6c4a3] to-tierra-dark">
      <div className="h-full w-full opacity-30 bg-[repeating-linear-gradient(90deg,transparent,transparent_38px,rgba(0,0,0,0.18)_38px,rgba(0,0,0,0.18)_40px)]" />
    </div>
  );
}

function FloatingClouds({
  hora,
  tipoBalcon,
}: {
  hora: HoraDelDia;
  tipoBalcon: TipoBalcon;
}) {
  const cloudCount =
    tipoBalcon === "sombra" ? 4 : tipoBalcon === "semisombra" ? 2 : 1;
  const isNight = hora === "noche";

  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-x-0 top-0 h-1/2 w-full"
      aria-hidden
    >
      {Array.from({ length: cloudCount }, (_, i) => {
        const baseX = 80 + i * 110;
        const y = 30 + (i % 2) * 22;
        const dur = 60 + i * 12;
        return (
          <motion.g
            key={i}
            initial={{ x: -120 }}
            animate={{ x: 600 }}
            transition={{ duration: dur, repeat: Infinity, ease: "linear", delay: -i * 18 }}
          >
            <g transform={`translate(${baseX} ${y})`} opacity={isNight ? 0.35 : 0.9}>
              <ellipse cx="0" cy="0" rx="22" ry="11" fill="#ffffff" />
              <ellipse cx="14" cy="-4" rx="18" ry="10" fill="#ffffff" />
              <ellipse cx="-12" cy="-2" rx="15" ry="9" fill="#ffffff" />
            </g>
          </motion.g>
        );
      })}
    </svg>
  );
}
