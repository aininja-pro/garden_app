import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      {/* Nav */}
      <header className="border-b border-[var(--color-border)]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-heading font-semibold text-[var(--color-primary)] text-lg">
            EcoYard
          </span>
          <Link
            href="/plan"
            className="text-sm text-[var(--color-primary)] hover:underline font-medium"
          >
            Start planning →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-5xl sm:text-6xl font-semibold text-[var(--color-text)] leading-tight mb-6">
          Your yard can feed <br className="hidden sm:block" />
          <span className="text-[var(--color-primary)]">a whole ecosystem</span>
        </h1>
        <p className="text-[var(--color-text-muted)] text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          EcoYard Planner uses AI and real weather data to build you a personalized native plant plan — one that actually works for monarchs, bluebirds, and bumblebees.
        </p>
        <Link
          href="/plan"
          className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-white font-semibold px-8 py-4 rounded-[var(--radius-button)] hover:bg-[var(--color-primary-dark)] transition-colors text-lg"
        >
          Plan my yard — it&apos;s free
        </Link>
        <p className="text-sm text-[var(--color-text-muted)] mt-4">
          No account needed to get started
        </p>
      </section>

      {/* Features */}
      <section className="bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="max-w-5xl mx-auto px-4 py-16 grid gap-8 sm:grid-cols-3">
          {[
            {
              emoji: "🌍",
              title: "Zone-aware",
              desc: "We detect your USDA hardiness zone and only recommend plants that will survive — and thrive — where you are.",
            },
            {
              emoji: "🤖",
              title: "AI-powered plans",
              desc: "Tell us your goals. Get a full planting plan, layout suggestions, wildlife connections, and a seasonal task calendar.",
            },
            {
              emoji: "🌿",
              title: "Native-first",
              desc: "Every recommendation prioritizes native species — the ones that have co-evolved with local wildlife for thousands of years.",
            },
          ].map((f) => (
            <div key={f.title} className="text-center">
              <div className="text-4xl mb-4" aria-hidden>{f.emoji}</div>
              <h3 className="font-heading text-xl font-semibold text-[var(--color-text)] mb-2">{f.title}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
