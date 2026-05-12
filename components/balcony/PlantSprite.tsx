"use client";

import { motion } from "framer-motion";

interface PlantSpec {
  stem: string;
  leaf: string;
  topShape: "fruit" | "flower" | "cluster" | "blade" | "leaves";
  topColor: string;
  topAccent?: string;
  maxStemHeight: number;
  leafSize: number;
  bushy?: boolean;
}

const SPECS: Record<string, PlantSpec> = {
  "tomate-cherry": {
    stem: "#6fa66b",
    leaf: "#7aba73",
    topShape: "fruit",
    topColor: "#e26a6a",
    maxStemHeight: 78,
    leafSize: 8,
  },
  shiso: {
    stem: "#6a3b6f",
    leaf: "#7a4a85",
    topShape: "leaves",
    topColor: "#6a3b6f",
    maxStemHeight: 60,
    leafSize: 12,
  },
  lavanda: {
    stem: "#8a9a6b",
    leaf: "#a8c089",
    topShape: "cluster",
    topColor: "#a36ad0",
    topAccent: "#7e4ab0",
    maxStemHeight: 72,
    leafSize: 5,
  },
  "mini-girasoles": {
    stem: "#6fa66b",
    leaf: "#7aba73",
    topShape: "flower",
    topColor: "#f4c542",
    topAccent: "#7a3e10",
    maxStemHeight: 80,
    leafSize: 9,
  },
  albahaca: {
    stem: "#5e9a5a",
    leaf: "#7aba73",
    topShape: "leaves",
    topColor: "#7aba73",
    maxStemHeight: 36,
    leafSize: 10,
    bushy: true,
  },
  lechuga: {
    stem: "#5e9a5a",
    leaf: "#a8d5a2",
    topShape: "leaves",
    topColor: "#a8d5a2",
    maxStemHeight: 22,
    leafSize: 14,
    bushy: true,
  },
  menta: {
    stem: "#5e9a5a",
    leaf: "#7aba73",
    topShape: "leaves",
    topColor: "#7aba73",
    maxStemHeight: 55,
    leafSize: 7,
  },
  cebollino: {
    stem: "#6fa66b",
    leaf: "#7aba73",
    topShape: "blade",
    topColor: "#7aba73",
    maxStemHeight: 65,
    leafSize: 5,
  },
};

const DEFAULT_SPEC: PlantSpec = {
  stem: "#7aba73",
  leaf: "#7aba73",
  topShape: "leaves",
  topColor: "#7aba73",
  maxStemHeight: 50,
  leafSize: 8,
};

interface Props {
  plantId: string;
  progress: number;
  width?: number;
}

export function PlantSprite({ plantId, progress, width = 80 }: Props) {
  const spec = SPECS[plantId] ?? DEFAULT_SPEC;
  const safeProgress = Math.max(0, Math.min(1, progress));
  const stemHeight = spec.maxStemHeight * Math.min(1, safeProgress * 1.1 + 0.05);
  const baseY = 110;
  const stemTopY = baseY - stemHeight;
  const cx = width / 2;

  const leafPairs = spec.bushy
    ? [
        { y: 0.15, side: -1 },
        { y: 0.25, side: 1 },
        { y: 0.4, side: -1 },
        { y: 0.5, side: 1 },
        { y: 0.65, side: -1 },
        { y: 0.78, side: 1 },
      ]
    : [
        { y: 0.3, side: -1 },
        { y: 0.45, side: 1 },
        { y: 0.6, side: -1 },
        { y: 0.75, side: 1 },
      ];

  const fruits = [
    { angle: -0.5, offset: 0 },
    { angle: 0.5, offset: 6 },
    { angle: 0, offset: -8 },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} 120`}
      width={width}
      height={120}
      className="overflow-visible"
    >
      {spec.topShape === "blade" ? (
        <g>
          {[-8, -4, 0, 4, 8].map((dx, i) => {
            const h = stemHeight * (0.85 + (i % 2) * 0.15);
            return (
              <motion.line
                key={i}
                x1={cx + dx}
                y1={baseY}
                x2={cx + dx * 1.2}
                y2={baseY - h}
                stroke={spec.topColor}
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={{
                  x2: cx + dx * 1.2,
                  y2: baseY - h,
                }}
                transition={{ duration: 0.8 }}
              />
            );
          })}
        </g>
      ) : (
        <>
          <motion.line
            x1={cx}
            y1={baseY}
            x2={cx}
            y2={stemTopY}
            stroke={spec.stem}
            strokeWidth={spec.bushy ? 2.5 : 2}
            strokeLinecap="round"
            animate={{ y2: stemTopY }}
            transition={{ duration: 0.8 }}
          />

          {leafPairs.map((leaf, i) => {
            const leafThreshold = leaf.y * 0.85;
            const visible = safeProgress > leafThreshold;
            const scale = visible
              ? Math.min(1, (safeProgress - leafThreshold) / 0.2)
              : 0;
            const ly = baseY - stemHeight * leaf.y;
            const lx = cx + leaf.side * (spec.leafSize * 0.6);
            return (
              <motion.ellipse
                key={i}
                cx={lx}
                cy={ly}
                rx={spec.leafSize}
                ry={spec.leafSize * 0.55}
                fill={spec.leaf}
                style={{ originX: cx, originY: ly }}
                animate={{
                  cx: lx,
                  cy: ly,
                  scale,
                  rotate: leaf.side * 25,
                }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
              />
            );
          })}

          {spec.topShape === "leaves" && safeProgress > 0.4 && (
            <motion.circle
              cx={cx}
              cy={stemTopY - 2}
              r={spec.leafSize * 1.1}
              fill={spec.topColor}
              initial={{ scale: 0 }}
              animate={{ scale: Math.min(1, (safeProgress - 0.4) / 0.4) }}
              transition={{ duration: 0.6 }}
            />
          )}

          {spec.topShape === "flower" && safeProgress > 0.55 && (
            <motion.g
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: Math.min(1, (safeProgress - 0.55) / 0.35) }}
              transition={{ duration: 0.8 }}
              style={{ transformOrigin: `${cx}px ${stemTopY}px` }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const a = (i * Math.PI) / 4;
                return (
                  <ellipse
                    key={i}
                    cx={cx + Math.cos(a) * 9}
                    cy={stemTopY + Math.sin(a) * 9}
                    rx="7"
                    ry="3.5"
                    fill={spec.topColor}
                    transform={`rotate(${(i * 180) / 4} ${cx + Math.cos(a) * 9} ${
                      stemTopY + Math.sin(a) * 9
                    })`}
                  />
                );
              })}
              <circle cx={cx} cy={stemTopY} r="5.5" fill={spec.topAccent} />
            </motion.g>
          )}

          {spec.topShape === "cluster" && safeProgress > 0.5 && (
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: Math.min(1, (safeProgress - 0.5) / 0.4) }}
              transition={{ duration: 0.7 }}
              style={{ transformOrigin: `${cx}px ${stemTopY}px` }}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={stemTopY - i * 4.5}
                  r="3.2"
                  fill={i % 2 === 0 ? spec.topColor : spec.topAccent}
                />
              ))}
            </motion.g>
          )}

          {spec.topShape === "fruit" && safeProgress > 0.6 && (
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: Math.min(1, (safeProgress - 0.6) / 0.3) }}
              transition={{ duration: 0.6 }}
              style={{ transformOrigin: `${cx}px ${stemTopY}px` }}
            >
              {fruits.map((f, i) => (
                <circle
                  key={i}
                  cx={cx + Math.cos(f.angle) * 9}
                  cy={stemTopY + 4 + f.offset}
                  r={4.5}
                  fill={spec.topColor}
                />
              ))}
            </motion.g>
          )}
        </>
      )}
    </svg>
  );
}
