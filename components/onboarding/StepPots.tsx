"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { NumMacetas } from "@/lib/types/profile";

const NUMBERS = [1, 2, 3, 4, 5, 6] as const;

interface Props {
  onNext: (data: { numMacetas: NumMacetas }) => void;
}

export function StepPots({ onNext }: Props) {
  const [selected, setSelected] = useState<NumMacetas | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-tierra-dark">
        ¿Cuántas macetas tienes?
      </h2>

      <fieldset>
        <legend className="sr-only">Número de macetas</legend>
        <div className="grid grid-cols-6 gap-2">
          {NUMBERS.map((n) => (
            <label key={n} className="cursor-pointer">
              <input
                type="radio"
                name="numMacetas"
                value={n}
                checked={selected === n}
                onChange={() => setSelected(n)}
                aria-label={String(n)}
                className="sr-only"
              />
              <span
                className={`flex h-12 w-full items-center justify-center rounded-xl border-2 font-display text-lg font-semibold transition-colors ${
                  selected === n
                    ? "border-verde-menta bg-verde-menta text-white"
                    : "border-tierra hover:border-verde-menta"
                }`}
              >
                {n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Button
        variant="primary"
        disabled={selected === null}
        onClick={() => onNext({ numMacetas: selected as NumMacetas })}
      >
        Continuar →
      </Button>
    </div>
  );
}
