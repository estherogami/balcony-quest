import Link from "next/link";

export default function GardenPage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-12 text-center">
      <h1 className="font-display text-3xl font-bold text-verde-menta-dark">
        Tu balcón
      </h1>
      <p className="font-body text-tierra-dark">
        Pronto verás aquí tu balcón con todas tus macetas. Mientras tanto, explora qué
        plantas encajan en tu espacio.
      </p>
      <Link href="/catalog" className="btn btn-primary">
        Ver catálogo de plantas
      </Link>
    </main>
  );
}
