import { Pillar } from "@/lib/bookContent";

export function PillarCard({ pillar }: { pillar: Pillar }) {
  return (
    <article
      className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      id={pillar.id}
    >
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-[0.3em] text-sky">Pillar</p>
        <h3 className="font-display text-2xl font-semibold text-ink">{pillar.title}</h3>
        <p className="text-sm text-slate-500">{pillar.subtitle}</p>
      </header>

      <blockquote className="border-l-4 border-sage pl-4 text-sm italic text-sage">
        “{pillar.mantra}”
      </blockquote>

      <section className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            Disciplines
          </h4>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-700">
            {pillar.disciplines.map((discipline) => (
              <li key={discipline}>{discipline}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            Practices
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {pillar.practices.map((practice) => (
              <span
                key={practice}
                className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
              >
                {practice}
              </span>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
