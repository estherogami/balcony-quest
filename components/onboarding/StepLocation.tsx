"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Hemisferio } from "@/lib/types/profile";

interface Props {
  onNext: (data: { hemisferio: Hemisferio; zona: string }) => void;
}

export function StepLocation({ onNext }: Props) {
  const [hemisferio, setHemisferio] = useState<Hemisferio | "">("");
  const [zona, setZona] = useState("");
  const valid = hemisferio !== "" && zona.trim() !== "";

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-tierra-dark">
        ¿Dónde cultivas?
      </h2>

      <fieldset className="flex flex-col gap-2">
        <legend className="font-body text-sm font-semibold text-tierra-dark mb-1">
          Hemisferio
        </legend>
        <div className="flex gap-4">
          {(["norte", "sur"] as const).map((h) => (
            <label key={h} className="flex items-center gap-2 cursor-pointer font-body">
              <input
                type="radio"
                name="hemisferio"
                value={h}
                checked={hemisferio === h}
                onChange={() => setHemisferio(h)}
                aria-label={h === "norte" ? "Norte" : "Sur"}
              />
              {h === "norte" ? "🌍 Norte" : "🌎 Sur"}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1">
        <label className="font-body text-sm font-semibold text-tierra-dark" htmlFor="zona">
          País o zona climática
        </label>
        <input
          id="zona"
          type="text"
          value={zona}
          onChange={(e) => setZona(e.target.value)}
          placeholder="Ej: España mediterránea, Buenos Aires…"
          className="w-full rounded-xl border-2 border-tierra px-4 py-3 font-body text-base outline-none focus:border-verde-menta"
        />
      </div>

      <Button
        variant="primary"
        disabled={!valid}
        onClick={() => onNext({ hemisferio: hemisferio as Hemisferio, zona: zona.trim() })}
      >
        Continuar →
      </Button>
    </div>
  );
}
