"use client";

import { motion } from "framer-motion";
import type { HoraDelDia } from "@/lib/types/garden";

interface Props {
  hora: HoraDelDia;
}

const GRADIENTS: Record<HoraDelDia, { from: string; to: string }> = {
  amanecer: { from: "#ffd9a8", to: "#fac8d4" },
  dia: { from: "#cde7f5", to: "#fffbe8" },
  atardecer: { from: "#f9b48a", to: "#e57e9c" },
  noche: { from: "#1f2a5a", to: "#3d3469" },
};

const STARS = Array.from({ length: 18 }, (_, i) => ({
  cx: (i * 53 + 17) % 380 + 10,
  cy: ((i * 31) % 120) + 10,
  r: (i % 3) + 0.6,
  delay: (i * 0.23) % 2,
}));

const SUN_RAYS = Array.from({ length: 8 }, (_, i) => i * (Math.PI / 4));

export function SkyLayer({ hora }: Props) {
  const { from, to } = GRADIENTS[hora];
  const isNight = hora === "noche";
  const isDay = hora === "dia";
  const sunVisible = hora === "amanecer" || hora === "dia" || hora === "atardecer";

  // Sun position: low at amanecer/atardecer, high at dia
  const sunY = hora === "dia" ? 70 : 120;
  const sunX = hora === "amanecer" ? 80 : hora === "atardecer" ? 320 : 200;

  return (
    <div
      data-hora={hora}
      className="absolute inset-0 overflow-hidden rounded-2xl"
      aria-hidden
    >
      <motion.svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        initial={false}
      >
        <defs>
          <linearGradient id={`sky-${hora}`} x1="0" y1="0" x2="0" y2="1">
            <motion.stop
              offset="0%"
              animate={{ stopColor: from }}
              transition={{ duration: 1.2 }}
            />
            <motion.stop
              offset="100%"
              animate={{ stopColor: to }}
              transition={{ duration: 1.2 }}
            />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill={`url(#sky-${hora})`} />

        {isNight && (
          <g data-testid="moon">
            <motion.circle
              cx="320"
              cy="70"
              r="22"
              fill="#fdf6c4"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <circle cx="313" cy="64" r="4" fill="#e9dca4" opacity="0.5" />
            <circle cx="327" cy="78" r="3" fill="#e9dca4" opacity="0.4" />
            {STARS.map((s, i) => (
              <motion.circle
                key={i}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill="#ffffff"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2.5 + s.delay,
                  repeat: Infinity,
                  delay: s.delay,
                }}
              />
            ))}
          </g>
        )}

        {sunVisible && (
          <g>
            {isDay &&
              SUN_RAYS.map((angle, i) => {
                const x1 = sunX + Math.cos(angle) * 28;
                const y1 = sunY + Math.sin(angle) * 28;
                const x2 = sunX + Math.cos(angle) * 42;
                const y2 = sunY + Math.sin(angle) * 42;
                return (
                  <motion.line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#f0cc5e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    animate={{ opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.12 }}
                  />
                );
              })}
            <motion.circle
              cx={sunX}
              cy={sunY}
              r="22"
              fill={hora === "atardecer" || hora === "amanecer" ? "#ffb37a" : "#f9e4a1"}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </g>
        )}
      </motion.svg>
    </div>
  );
}
