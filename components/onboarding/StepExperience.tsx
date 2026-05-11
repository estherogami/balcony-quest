"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Experiencia } from "@/lib/types/profile";

const OPTIONS: { value: Experiencia; label: string; icon: string }[] = [
  { value: "primera-vez", label: "Primera vez", icon: "🌱" },
  { value: "algo-experiencia", label: "Algo de experiencia", icon: "🌿" },
  { value: "pulgar-verde", label: "Pulgar verde", icon: "🌳" },
];

interface Props {
  onNext: (data: { experiencia: Experiencia }) => void;
}

export function StepExperience({ onNext }: Props) {
  const [selected, setSelected] = useState<Experiencia | "">("");

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-tierra-dark">
        ¿Cuánta experiencia tienes con plantas?
      </h2>

      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">Nivel de experiencia</legend>
        {OPTIONS.map(({ value, label, icon }) => (
          <label
            key={value}
            className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 cursor-pointer font-body transition-colors ${
              selected === value
                ? "border-verde-menta bg-verde-menta/20"
                : "border-tierra hover:border-verde-menta"
            }`}
          >
            <input
              type="radio"
              name="experiencia"
              value={value}
              checked={selected === value}
              onChange={() => setSelected(value)}
              aria-label={label}
              className="sr-only"
            />
            <span className="text-xl">{icon}</span>
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <Button
        variant="primary"
        disabled={selected === ""}
        onClick={() => onNext({ experiencia: selected as Experiencia })}
      >
        ¡Empezar mi jardín! 🌻
      </Button>
    </div>
  );
}
