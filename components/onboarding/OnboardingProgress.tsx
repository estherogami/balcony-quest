import { ProgressBar } from "@/components/ui/ProgressBar";

interface Props {
  currentStep: number;
  totalSteps: number;
}

export function OnboardingProgress({ currentStep, totalSteps }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-body text-sm text-tierra-dark">
        Paso {currentStep} de {totalSteps}
      </span>
      <ProgressBar value={(currentStep / totalSteps) * 100} />
    </div>
  );
}
