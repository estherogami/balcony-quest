"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProfileStore } from "@/lib/store/profileStore";
import type { Profile } from "@/lib/types/profile";
import { OnboardingProgress } from "./OnboardingProgress";
import { StepName } from "./StepName";
import { StepLocation } from "./StepLocation";
import { StepBalcony } from "./StepBalcony";
import { StepPots } from "./StepPots";
import { StepExperience } from "./StepExperience";

const TOTAL_STEPS = 5;

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<Profile>>({});
  const setProfile = useProfileStore((s) => s.setProfile);
  const router = useRouter();

  function handleNext(partial: Partial<Profile>) {
    const merged = { ...data, ...partial };
    if (step < TOTAL_STEPS) {
      setData(merged);
      setStep((s) => s + 1);
    } else {
      setProfile(merged as Profile);
      router.replace("/garden");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-crema px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-display text-4xl font-bold text-verde-menta-dark mb-1">
            Garden Quest
          </h1>
          <p className="font-body text-tierra">Tu jardín de balcón, semana a semana</p>
        </div>

        <div className="card flex flex-col gap-6">
          <OnboardingProgress currentStep={step} totalSteps={TOTAL_STEPS} />

          {step === 1 && <StepName onNext={handleNext} />}
          {step === 2 && <StepLocation onNext={handleNext} />}
          {step === 3 && <StepBalcony onNext={handleNext} />}
          {step === 4 && <StepPots onNext={handleNext} />}
          {step === 5 && <StepExperience onNext={handleNext} />}
        </div>
      </div>
    </div>
  );
}
