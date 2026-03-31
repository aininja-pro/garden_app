"use client";

import { useEffect } from "react";
import { usePlannerStore } from "@/lib/store";
import { Badge, Card, CardTitle, CardDescription, Button } from "@/components/ui";
import type { PlanningContext } from "@/lib/claude";

const MONTH_NAMES = [
  "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const CATEGORY_COLORS: Record<string, string> = {
  plant: "primary",
  prune: "secondary",
  leave: "success",
  watch: "warning",
};

export function Step5Results() {
  const {
    location, weather, conditions, goals, existingPlants,
    planResult, planStreaming, planRaw,
    setPlanStreaming, appendPlanRaw, setPlanResult,
    prevStep,
  } = usePlannerStore();

  // Kick off the streaming fetch when this step mounts
  useEffect(() => {
    if (planResult || planStreaming || !location || !weather) return;

    setPlanStreaming(true);

    const ctx: PlanningContext = {
      address: location.address,
      zone: location.zone,
      season: weather.season,
      weatherSummary: weather.summary,
      frostRisk: weather.frostRisk
        ? `Frost expected ${weather.frostDate ?? "this week"}`
        : "No frost risk in next 7 days",
      width: conditions.width,
      height: conditions.height,
      sunExposure: conditions.sunExposure,
      soilType: conditions.soilType,
      moisture: conditions.moisture,
      goals,
      existingPlants,
    };

    let buffer = "";

    fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ctx),
    }).then(async (res) => {
      if (!res.body) throw new Error("No response body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const event = JSON.parse(line.slice(6));
            if (event.type === "delta") {
              buffer += event.text;
              appendPlanRaw(event.text);
            } else if (event.type === "complete" && event.plan) {
              setPlanResult(event.plan);
            } else if (event.type === "error") {
              console.error("Plan error:", event.message);
              setPlanStreaming(false);
            }
          } catch {
            // incomplete JSON chunk — continue
          }
        }
      }
    }).catch((err) => {
      console.error("Streaming error:", err);
      setPlanStreaming(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
            Your ecosystem plan
          </h2>
          {location && (
            <p className="text-sm text-[var(--color-text-muted)] mt-1">
              Zone {location.zone} · {conditions.width}ft × {conditions.height}ft · {conditions.sunExposure} sun
            </p>
          )}
        </div>
        <Button variant="secondary" size="sm" onClick={prevStep}>
          ← Back
        </Button>
      </div>

      {/* Streaming / loading state */}
      {planStreaming && !planResult && (
        <div className="space-y-4">
          {/* Frost warning */}
          {weather?.frostRisk && (
            <div className="bg-amber-50 border border-amber-200 rounded-[var(--radius-card)] p-4 text-sm text-amber-800">
              ⚠️ {weather.summary}
            </div>
          )}

          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
              <span className="text-sm text-[var(--color-text-muted)]">
                Building your ecosystem plan…
              </span>
            </div>
            {planRaw && (
              <pre className="text-xs text-[var(--color-text-muted)] font-mono overflow-hidden max-h-32 whitespace-pre-wrap">
                {planRaw.slice(-400)}
              </pre>
            )}
          </div>
        </div>
      )}

      {/* No location / not started */}
      {!planStreaming && !planResult && !location && (
        <div className="text-center py-16 text-[var(--color-text-muted)]">
          <p>Complete the previous steps to generate your plan.</p>
        </div>
      )}

      {/* Full result */}
      {planResult && (
        <div className="space-y-8">
          {/* Frost warning */}
          {weather?.frostRisk && (
            <div className="bg-amber-50 border border-amber-200 rounded-[var(--radius-card)] p-4 text-sm text-amber-800">
              ⚠️ {weather.summary}
            </div>
          )}

          {/* Ecosystem story */}
          <Card>
            <CardTitle className="mb-2">The ecosystem story</CardTitle>
            <CardDescription className="text-base leading-relaxed">
              {planResult.ecosystem_story}
            </CardDescription>
          </Card>

          {/* Recommended plants */}
          <section aria-label="Recommended plants">
            <h3 className="font-heading text-lg font-semibold text-[var(--color-text)] mb-4">
              Recommended plants ({planResult.plants.length})
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {planResult.plants.map((p, i) => (
                <Card key={p.id ?? i}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <CardTitle className="text-base">{p.commonName ?? p.id}</CardTitle>
                    <Badge variant="muted" className="shrink-0">#{p.priority}</Badge>
                  </div>
                  <CardDescription>{p.reason}</CardDescription>
                </Card>
              ))}
            </div>
          </section>

          {/* Wildlife connections */}
          {planResult.wildlife_connections.length > 0 && (
            <section aria-label="Wildlife connections">
              <h3 className="font-heading text-lg font-semibold text-[var(--color-text)] mb-4">
                Wildlife connections
              </h3>
              <div className="space-y-3">
                {planResult.wildlife_connections.map((wc, i) => (
                  <Card key={i}>
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-base capitalize">{wc.animal}</CardTitle>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {wc.plants.map((p) => (
                        <Badge key={p} variant="primary">{p}</Badge>
                      ))}
                    </div>
                    {wc.missing.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs text-[var(--color-accent)] font-medium">Missing links: </span>
                        {wc.missing.map((m) => (
                          <Badge key={m} variant="accent" className="mr-1">{m}</Badge>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Seasonal tasks */}
          {planResult.seasonal_tasks.length > 0 && (
            <section aria-label="Seasonal tasks">
              <h3 className="font-heading text-lg font-semibold text-[var(--color-text)] mb-4">
                Seasonal task list
              </h3>
              <div className="space-y-2">
                {planResult.seasonal_tasks.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 py-2 border-b border-[var(--color-border)] last:border-0"
                  >
                    <span className="text-xs font-mono text-[var(--color-text-muted)] pt-0.5 w-8 shrink-0">
                      {MONTH_NAMES[t.month]}
                    </span>
                    <Badge variant={(CATEGORY_COLORS[t.category] ?? "default") as "primary" | "secondary" | "accent" | "success" | "warning" | "muted" | "default"}>
                      {t.category}
                    </Badge>
                    <span className="text-sm text-[var(--color-text)]">{t.task}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
