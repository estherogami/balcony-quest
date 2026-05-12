"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Plant } from "@/lib/types/plant";

interface Props {
  plants: Plant[];
  onSelect: (plant: Plant) => void;
  onClose: () => void;
}

export function PlantingModal({ plants, onSelect, onClose }: Props) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="card w-full max-w-md max-h-[80vh] overflow-y-auto"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <h2 className="font-display text-xl font-semibold text-tierra-dark">
              Plantar algo aquí
            </h2>
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="text-tierra-dark hover:text-tierra-dark/60 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          {plants.length === 0 ? (
            <p className="font-body text-sm text-tierra-dark">
              No hay plantas compatibles con tu balcón en esta temporada. Prueba el catálogo
              para ver todas.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {plants.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => onSelect(p)}
                    aria-label={p.nombre}
                    className="flex w-full items-center gap-3 rounded-xl border-2 border-tierra px-3 py-2 text-left transition-colors hover:border-verde-menta hover:bg-verde-menta/10"
                  >
                    <span className="text-2xl" aria-hidden>
                      {p.emoji}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-display font-semibold text-tierra-dark">
                        {p.nombre}
                      </span>
                      <span className="font-body text-xs text-tierra-dark/70">
                        {p.semanasCiclo} sem · {p.descripcionCorta}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
