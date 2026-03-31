"use client";

import { usePlannerStore } from "@/lib/store";
import { StepIndicator } from "./StepIndicator";
import { Step1Location } from "./Step1Location";
import { Step2Conditions } from "./Step2Conditions";
import { Step3Goals } from "./Step3Goals";
import { Step4ExistingPlants } from "./Step4ExistingPlants";
import { Step5Results } from "./Step5Results";

export function PlannerWizard() {
  const { step } = usePlannerStore();

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Progress */}
        <div className="flex justify-center mb-12">
          <StepIndicator current={step} />
        </div>

        {/* Step content */}
        <div className="animate-fadeIn">
          {step === 1 && <Step1Location />}
          {step === 2 && <Step2Conditions />}
          {step === 3 && <Step3Goals />}
          {step === 4 && <Step4ExistingPlants />}
          {step === 5 && <Step5Results />}
        </div>
      </div>
    </div>
  );
}
