"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useProfileStore } from "@/lib/store/profileStore";
import { useGardenStore } from "@/lib/store/gardenStore";
import { BalconyScene } from "@/components/balcony/BalconyScene";
import { PlantingModal } from "@/components/balcony/PlantingModal";
import { PLANTS } from "@/lib/data/plants";
import { filterPlants } from "@/lib/utils/catalog";
import { getTemporadaActual } from "@/lib/utils/temporada";
import { getHoraDelDia } from "@/lib/utils/horaDelDia";
import type { Plant } from "@/lib/types/plant";

export default function GardenPage() {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [openPotId, setOpenPotId] = useState<number | null>(null);
  const profile = useProfileStore((s) => s.profile);
  const isOnboarded = useProfileStore((s) => s.isOnboarded);
  const plantar = useGardenStore((s) => s.plantar);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mounted && !isOnboarded) {
      router.replace("/");
    }
  }, [mounted, isOnboarded, router]);

  if (!mounted || !profile || !now) return null;

  const hora = getHoraDelDia(now);
  const temporada = getTemporadaActual(profile.hemisferio, now);
  const compatibles = filterPlants(PLANTS, {
    tipoBalcon: profile.tipoBalcon,
    temporada,
  });

  const handleSelect = (plant: Plant) => {
    if (openPotId === null) return;
    plantar(openPotId, plant.id);
    setOpenPotId(null);
  };

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-verde-menta-dark">
            Hola, {profile.nombre} 👋
          </h1>
          <p className="font-body text-sm text-tierra-dark">
            {labelHora(hora)} · Tu balcón en {profile.zona}
          </p>
        </div>
        <Link href="/catalog" className="btn btn-ghost">
          Catálogo
        </Link>
      </header>

      <BalconyScene
        numMacetas={profile.numMacetas}
        tipoBalcon={profile.tipoBalcon}
        hora={hora}
        onPlantar={(potId) => setOpenPotId(potId)}
      />

      <p className="font-body text-center text-sm text-tierra-dark/80">
        Toca una maceta vacía para plantar algo. Las plantas van creciendo solas con el paso de las semanas.
      </p>

      {openPotId !== null && (
        <PlantingModal
          plants={compatibles}
          onSelect={handleSelect}
          onClose={() => setOpenPotId(null)}
        />
      )}
    </main>
  );
}

function labelHora(h: ReturnType<typeof getHoraDelDia>) {
  if (h === "amanecer") return "Amanece sobre tu balcón";
  if (h === "dia") return "Sol de mediodía";
  if (h === "atardecer") return "Atardece sobre tu balcón";
  return "Bajo las estrellas";
}
