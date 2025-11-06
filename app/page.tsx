import { FocusDrillGrid } from "@/components/FocusDrillCard";
import { Header } from "@/components/Header";
import { PillarCard } from "@/components/PillarCard";
import { QuoteBlock } from "@/components/QuoteBlock";
import {
  manifesto,
  microPrinciples,
  pillars,
  roadmap,
  rules
} from "@/lib/bookContent";
import Link from "next/link";

export default function Page() {
  return (
    <div className="pb-24">
      <Header />
      <main className="mx-auto max-w-6xl space-y-24 px-4 pt-12 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]" id="introduction">
          <div className="space-y-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-sky">
              The Self-Command Field Guide
            </span>
            <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Discipline Doctrine
            </h1>
            <p className="text-lg leading-8 text-slate-600">
              This self-help book is a blueprint for cultivating unwavering discipline, weaponizing
              focus, and installing systems that make success inevitable. Treat it as an operating
              manual: a living text to revisit, annotate, and execute against.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#pillars"
                className="inline-flex items-center rounded-full bg-sage px-6 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-sage/90"
              >
                Explore the Pillars
              </Link>
              <Link
                href="#roadmap"
                className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sage hover:text-sage"
              >
                Build Your Roadmap
              </Link>
            </div>
          </div>
          <QuoteBlock
            quote="Success is rented. Discipline is the rent, due each sunrise."
            author="Field Notes"
          />
        </section>

        <section className="space-y-10" id="pillars">
          <header className="space-y-4">
            <h2 className="font-display text-3xl text-ink">The Four Pillars of Uncompromising Success</h2>
            <p className="text-slate-600">
              Each pillar is a framework you can install immediately. Study the mantra. Adopt the
              disciplines. Practice until the behaviors become identity.
            </p>
          </header>
          <div className="grid gap-8 lg:grid-cols-2">
            {pillars.map((pillar) => (
              <PillarCard key={pillar.id} pillar={pillar} />
            ))}
          </div>
        </section>

        <section className="space-y-8" id="rules">
          <header className="space-y-2">
            <h2 className="font-display text-3xl text-ink">Rules of the Disciplined Operator</h2>
            <p className="text-slate-600">
              Rules strip out decision fatigue. Adopt these, and you create an environment where
              excellence becomes default.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {rules.map((rule) => (
              <article
                key={rule.title}
                className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm"
              >
                <h3 className="font-display text-xl text-ink">{rule.title}</h3>
                <p className="mt-3 text-sm text-slate-600">{rule.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8" id="focus">
          <header className="space-y-2">
            <h2 className="font-display text-3xl text-ink">Focus Drills</h2>
            <p className="text-slate-600">
              Deploy these drills weekly. Track your attention depth and note the micro-adjustments
              that increase execution quality.
            </p>
          </header>
          <FocusDrillGrid />
        </section>

        <section className="space-y-8" id="roadmap">
          <header className="space-y-3">
            <h2 className="font-display text-3xl text-ink">Roadmap: From Drift to Dominance</h2>
            <p className="text-slate-600">
              Success compounds when you sequence your energy. Follow this roadmap to stabilize,
              systemize, and then amplify your progress.
            </p>
          </header>
          <div className="grid gap-8 lg:grid-cols-3">
            {roadmap.map((stage) => (
              <article
                key={stage.phase}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm"
              >
                <header className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                    {stage.phase}
                  </p>
                  <p className="text-sm text-slate-600">{stage.focus}</p>
                </header>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {stage.wins.map((win) => (
                    <li key={win}>{win}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6" id="principles">
          <header className="space-y-2">
            <h2 className="font-display text-3xl text-ink">Micro-Principles Worth Repeating</h2>
            <p className="text-slate-600">
              These are your audible reminders. Post them near your workspace or in your daily
              planner.
            </p>
          </header>
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm">
            <ul className="grid gap-4 sm:grid-cols-2">
              {microPrinciples.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-sage" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-sm" id="manifesto">
          <h2 className="font-display text-3xl text-ink">Discipline Manifesto</h2>
          <p className="mt-6 whitespace-pre-line text-lg leading-8 text-slate-700">{manifesto}</p>
        </section>
      </main>
      <footer className="mx-auto mt-24 max-w-6xl px-4 pb-10 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
        Built for those who choose standards over shortcuts.
      </footer>
    </div>
  );
}
