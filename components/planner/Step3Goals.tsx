"use client";

import { Button } from "@/components/ui";
import { usePlannerStore } from "@/lib/store";
import type { YardGoal } from "@/lib/store";

const GOAL_OPTIONS: { id: YardGoal; label: string; emoji: string; description: string }[] = [
  {
    id: "pollinators",
    label: "Pollinators",
    emoji: "🐝",
    description: "Bees, native wasps, beetles — the workforce behind 75% of flowering plants.",
  },
  {
    id: "butterflies",
    label: "Butterflies",
    emoji: "🦋",
    description: "Host plants for caterpillars, nectar for adults. Every stage needs something different.",
  },
  {
    id: "hummingbirds",
    label: "Hummingbirds",
    emoji: "🌺",
    description: "Tubular red and orange flowers fueled hummingbird migration for millennia.",
  },
  {
    id: "songbirds",
    label: "Songbirds",
    emoji: "🐦",
    description: "Berries, seeds, and insects. A yard with layers attracts dozens of species.",
  },
  {
    id: "beneficial-insects",
    label: "Beneficial Insects",
    emoji: "🐞",
    description: "Ladybugs, lacewings, parasitic wasps — your natural pest control team.",
  },
  {
    id: "small-mammals",
    label: "Small Mammals",
    emoji: "🐿️",
    description: "Chipmunks, rabbits, and foxes play roles in seed dispersal and population balance.",
  },
  {
    id: "amphibians",
    label: "Amphibians",
    emoji: "🐸",
    description: "Frogs and toads eat enormous numbers of insects and indicate a healthy ecosystem.",
  },
];

export function Step3Goals() {
  const { goals, toggleGoal, nextStep, prevStep } = usePlannerStore();

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)] mb-2">
        What do you want to attract?
      </h2>
      <p className="text-[var(--color-text-muted)] mb-8">
        Pick everything that excites you. The more goals you choose, the richer the ecosystem web we'll build for you.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {GOAL_OPTIONS.map((goal) => {
          const selected = goals.includes(goal.id);
          return (
            <button
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              aria-pressed={selected}
              className={[
                "flex items-start gap-3 p-4 rounded-[var(--radius-card)] border text-left transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
                selected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)]/8 shadow-sm"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]/40",
              ].join(" ")}
            >
              <span className="text-2xl leading-none mt-0.5" aria-hidden>
                {goal.emoji}
              </span>
              <div>
                <div className="font-medium text-[var(--color-text)] text-sm">{goal.label}</div>
                <div className="text-xs text-[var(--color-text-muted)] mt-0.5 leading-relaxed">
                  {goal.description}
                </div>
              </div>
              {selected && (
                <div className="ml-auto shrink-0">
                  <div className="w-5 h-5 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                      <path
                        d="M1.5 5l2.5 2.5 5-5"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button onClick={nextStep} disabled={goals.length === 0}>
          {goals.length === 0 ? "Select at least one goal" : `Continue with ${goals.length} goal${goals.length !== 1 ? "s" : ""}`}
        </Button>
      </div>
    </div>
  );
}
