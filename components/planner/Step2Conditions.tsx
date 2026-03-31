"use client";

import { Button, Select, Input } from "@/components/ui";
import { usePlannerStore } from "@/lib/store";
import type { SunExposure, SoilType, Moisture } from "@/lib/store";

const SUN_OPTIONS = [
  { value: "full", label: "Full sun (6+ hours direct)" },
  { value: "partial", label: "Partial sun/shade (3–6 hours)" },
  { value: "shade", label: "Mostly shade (< 3 hours)" },
];
const SOIL_OPTIONS = [
  { value: "loam", label: "Loam (dark, crumbly, ideal)" },
  { value: "clay", label: "Clay (dense, holds water)" },
  { value: "sandy", label: "Sandy (drains fast)" },
  { value: "rocky", label: "Rocky / thin soil" },
];
const MOISTURE_OPTIONS = [
  { value: "wet", label: "Wet (stays soggy after rain)" },
  { value: "average", label: "Average (dries out normally)" },
  { value: "dry", label: "Dry (drains quickly, rarely soggy)" },
];

export function Step2Conditions() {
  const { conditions, setConditions, nextStep, prevStep } = usePlannerStore();

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)] mb-2">
        Tell us about your yard
      </h2>
      <p className="text-[var(--color-text-muted)] mb-8">
        These conditions determine which plants will actually thrive — not just survive.
      </p>

      <div className="flex flex-col gap-5">
        {/* Size */}
        <fieldset>
          <legend className="text-sm font-medium text-[var(--color-text)] mb-2">
            Approximate size (feet)
          </legend>
          <div className="flex gap-3 items-end">
            <Input
              label="Width"
              type="number"
              min={1}
              max={500}
              value={conditions.width}
              onChange={(e) => setConditions({ width: Number(e.target.value) })}
              className="w-28"
            />
            <span className="text-[var(--color-text-muted)] pb-2.5">×</span>
            <Input
              label="Depth"
              type="number"
              min={1}
              max={500}
              value={conditions.height}
              onChange={(e) => setConditions({ height: Number(e.target.value) })}
              className="w-28"
            />
            <span className="text-[var(--color-text-muted)] pb-2.5">ft</span>
          </div>
        </fieldset>

        <Select
          label="Sun exposure"
          options={SUN_OPTIONS}
          value={conditions.sunExposure}
          onChange={(e) => setConditions({ sunExposure: e.target.value as SunExposure })}
          hint="Estimate the sunniest part of the area you're planting."
        />

        <Select
          label="Soil type"
          options={SOIL_OPTIONS}
          value={conditions.soilType}
          onChange={(e) => setConditions({ soilType: e.target.value as SoilType })}
          hint="Not sure? Grab a handful after rain. Clay sticks together; sandy crumbles; loam holds its shape loosely."
        />

        <Select
          label="Moisture level"
          options={MOISTURE_OPTIONS}
          value={conditions.moisture}
          onChange={(e) => setConditions({ moisture: e.target.value as Moisture })}
        />
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button onClick={nextStep}>Continue</Button>
      </div>
    </div>
  );
}
