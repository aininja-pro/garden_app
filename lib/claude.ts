import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const PLANNING_MODEL = "claude-opus-4-6";

// ---- Types ----

export interface PlanningContext {
  address: string;
  zone: string;
  season: string;
  weatherSummary: string;
  frostRisk: string;
  width: number;
  height: number;
  sunExposure: "full" | "partial" | "shade";
  soilType: "clay" | "loam" | "sandy" | "rocky";
  moisture: "wet" | "average" | "dry";
  goals: string[];
  existingPlants: string[];
}

export const PLAN_OUTPUT_SCHEMA = `{
  "plants": [
    { "id": "string", "commonName": "string", "reason": "string", "priority": 1 }
  ],
  "layout": {
    "zones": [{ "name": "string", "description": "string" }],
    "suggested_placements": [{ "plantId": "string", "zone": "string", "notes": "string" }]
  },
  "ecosystem_story": "string",
  "wildlife_connections": [
    { "animal": "string", "plants": ["string"], "missing": ["string"] }
  ],
  "seasonal_tasks": [
    { "month": 1, "task": "string", "category": "plant|prune|leave|watch" }
  ]
}`;

// ---- System prompt builder ----

export function buildPlanningPrompt(ctx: PlanningContext): string {
  return `You are an expert ecological garden designer. You help people build yards that support full living ecosystems.

CONTEXT:
- Location: ${ctx.address}
- USDA Hardiness Zone: ${ctx.zone}
- Current season: ${ctx.season}
- Current weather: ${ctx.weatherSummary}
- Frost forecast: ${ctx.frostRisk}

YARD CONDITIONS:
- Size: ${ctx.width}ft × ${ctx.height}ft
- Sun: ${ctx.sunExposure}
- Soil: ${ctx.soilType}
- Moisture: ${ctx.moisture}

USER GOALS: ${ctx.goals.join(", ")}
EXISTING PLANTS: ${ctx.existingPlants.length > 0 ? ctx.existingPlants.join(", ") : "None"}

RULES:
1. Never recommend invasive species. Flag any borderline ones.
2. Every plant must be zone-compatible with zone ${ctx.zone}.
3. Prioritize native species. Cultivars second. Exotics last.
4. Think in ecosystem chains — what eats what, what nests where, what pollinates what.
5. Surface "missing links" — what habitat element would complete the ecosystem.
6. Return ONLY valid JSON matching the output schema below. No prose outside the JSON.

OUTPUT SCHEMA:
${PLAN_OUTPUT_SCHEMA}`;
}
