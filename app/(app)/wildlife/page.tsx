import { Badge, Card, CardTitle, CardDescription } from "@/components/ui";
import wildlifeData from "@/data/wildlife.json";

export const metadata = { title: "Wildlife guide — EcoYard Planner" };

const TYPE_EMOJI: Record<string, string> = {
  butterfly: "🦋",
  bird: "🐦",
  pollinator: "🐝",
  "beneficial-insect": "🐞",
};

export default function WildlifePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-semibold text-[var(--color-text)] mb-2">
        Wildlife attraction guide
      </h1>
      <p className="text-[var(--color-text-muted)] mb-10 max-w-2xl">
        Every creature on this list plays a role in a healthy yard ecosystem. Click through to see which plants attract them and what habitat features help.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {wildlifeData.map((w) => (
          <Card key={w.id} hover>
            <div className="flex items-start gap-3">
              <span className="text-3xl leading-none mt-0.5" aria-hidden>
                {TYPE_EMOJI[w.type] ?? "🌿"}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <CardTitle className="text-base">{w.commonName}</CardTitle>
                  <Badge variant="muted">{w.type}</Badge>
                </div>
                <CardDescription className="text-xs mb-3">{w.ecologicalRole}</CardDescription>
                <div className="flex flex-wrap gap-1">
                  {w.attractedBy.plants.map((p) => (
                    <Badge key={p} variant="primary" className="text-xs">{p}</Badge>
                  ))}
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-3 italic leading-relaxed">
                  {w.funFact}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
