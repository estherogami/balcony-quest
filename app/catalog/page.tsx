"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useProfileStore } from "@/lib/store/profileStore";
import { PlantCatalog } from "@/components/catalog/PlantCatalog";
import { PLANTS } from "@/lib/data/plants";
import { getTemporadaActual } from "@/lib/utils/temporada";

export default function CatalogPage() {
  const [mounted, setMounted] = useState(false);
  const profile = useProfileStore((s) => s.profile);
  const isOnboarded = useProfileStore((s) => s.isOnboarded);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isOnboarded) {
      router.replace("/");
    }
  }, [mounted, isOnboarded, router]);

  if (!mounted || !profile) return null;

  const temporada = getTemporadaActual(profile.hemisferio);

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-verde-menta-dark">
            Catálogo
          </h1>
          <p className="font-body text-sm text-tierra-dark">
            Plantas pensadas para tu balcón y la temporada actual.
          </p>
        </div>
        <Link href="/garden" className="btn btn-ghost">
          ← Mi balcón
        </Link>
      </header>

      <PlantCatalog
        plants={PLANTS}
        tipoBalcon={profile.tipoBalcon}
        temporada={temporada}
      />
    </main>
  );
}
