import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PlantDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-12 text-center">
      <h1 className="font-display text-3xl font-bold text-verde-menta-dark">
        Detalle de planta
      </h1>
      <p className="font-body text-tierra-dark">
        La guía completa de <span className="font-semibold">{id}</span> llegará próximamente 🌱
      </p>
      <Link href="/catalog" className="btn btn-ghost">
        ← Volver al catálogo
      </Link>
    </main>
  );
}
