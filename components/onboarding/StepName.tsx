"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface Props {
  onNext: (data: { nombre: string }) => void;
}

export function StepName({ onNext }: Props) {
  const [nombre, setNombre] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-tierra-dark">
        ¿Cómo te llamas?
      </h2>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Tu nombre o apodo"
        className="w-full rounded-xl border-2 border-tierra px-4 py-3 font-body text-base outline-none focus:border-verde-menta"
        aria-label="Tu nombre o apodo"
      />
      <Button
        variant="primary"
        disabled={nombre.trim() === ""}
        onClick={() => onNext({ nombre: nombre.trim() })}
      >
        Continuar →
      </Button>
    </div>
  );
}
