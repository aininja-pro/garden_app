import Link from "next/link";
import { Button } from "@/components/ui";

export const metadata = { title: "My yards — EcoYard Planner" };

export default function DashboardPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-semibold text-[var(--color-text)]">
          My yards
        </h1>
        <Link href="/plan">
          <Button>Plan a yard</Button>
        </Link>
      </div>

      {/* Empty state */}
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="text-6xl mb-4" aria-hidden>🌱</div>
        <h2 className="font-heading text-xl font-semibold text-[var(--color-text)] mb-2">
          No saved yards yet
        </h2>
        <p className="text-[var(--color-text-muted)] max-w-sm mb-6">
          Run the planner to generate your first ecosystem plan. You can save it once you have an account.
        </p>
        <Link href="/plan">
          <Button>Start planning</Button>
        </Link>
      </div>
    </div>
  );
}
