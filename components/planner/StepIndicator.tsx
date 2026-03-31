"use client";

const STEPS = [
  { n: 1, label: "Location" },
  { n: 2, label: "Your Yard" },
  { n: 3, label: "Goals" },
  { n: 4, label: "Existing Plants" },
  { n: 5, label: "Your Plan" },
] as const;

export function StepIndicator({ current }: { current: number }) {
  return (
    <nav aria-label="Planner steps" className="flex items-center gap-0">
      {STEPS.map((step, i) => {
        const done = step.n < current;
        const active = step.n === current;
        return (
          <div key={step.n} className="flex items-center">
            {/* Circle */}
            <div className="flex flex-col items-center gap-1">
              <div
                aria-current={active ? "step" : undefined}
                className={[
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors",
                  done
                    ? "bg-[var(--color-primary)] text-white"
                    : active
                    ? "bg-[var(--color-primary)] text-white ring-4 ring-[var(--color-primary)]/20"
                    : "bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]",
                ].join(" ")}
              >
                {done ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path
                      d="M2.5 7l3 3 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  step.n
                )}
              </div>
              <span
                className={[
                  "text-xs whitespace-nowrap hidden sm:block",
                  active
                    ? "text-[var(--color-primary)] font-medium"
                    : "text-[var(--color-text-muted)]",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>

            {/* Connector */}
            {i < STEPS.length - 1 && (
              <div
                className={[
                  "h-0.5 w-12 sm:w-16 mx-1 mb-4 rounded transition-colors",
                  done ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]",
                ].join(" ")}
                aria-hidden
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
