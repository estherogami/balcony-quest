"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { TipoBalcon } from "@/lib/types/profile";

const OPTIONS: { value: TipoBalcon; label: string; icon: string }[] = [
  { value: "sol-pleno", label: "Sol pleno", icon: "☀️" },
  { value: "semisombra", label: "Semisombra", icon: "⛅" },
  { value: "sombra", label: "Sombra", icon: "🌥" },
];

interface Props {
  onNext: (data: { tipoBalcon: TipoBalcon }) => void;
}

export function StepBalcony({ onNext }: Props) {
  const [selected, setSelected] = useState<TipoBalcon | "">("");

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-tierra-dark">
        ¿Cómo es tu balcón?
      </h2>

      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">Tipo de balcón</legend>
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
              name="tipoBalcon"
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
        onClick={() => onNext({ tipoBalcon: selected as TipoBalcon })}
      >
        Continuar →
      </Button>
    </div>
  );
}
