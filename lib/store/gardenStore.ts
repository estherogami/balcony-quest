import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Pot } from "@/lib/types/garden";

interface GardenStore {
  pots: Pot[];
  initPots: (count: number) => void;
  plantar: (potId: number, plantId: string, fechaSiembra?: string) => void;
  vaciar: (potId: number) => void;
  clearGarden: () => void;
}

export const useGardenStore = create<GardenStore>()(
  persist(
    (set, get) => ({
      pots: [],
      initPots: (count) => {
        const current = get().pots;
        if (current.length === count) return;
        const next: Pot[] = Array.from({ length: count }, (_, i) => {
          const existing = current[i];
          return existing ? existing : { id: i };
        });
        set({ pots: next });
      },
      plantar: (potId, plantId, fechaSiembra) =>
        set((state) => ({
          pots: state.pots.map((p) =>
            p.id === potId
              ? { ...p, plantId, fechaSiembra: fechaSiembra ?? new Date().toISOString() }
              : p
          ),
        })),
      vaciar: (potId) =>
        set((state) => ({
          pots: state.pots.map((p) =>
            p.id === potId ? { id: p.id } : p
          ),
        })),
      clearGarden: () => set({ pots: [] }),
    }),
    { name: "gq_garden" }
  )
);
