import { focusDrills } from "@/lib/bookContent";

export function FocusDrillGrid() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {focusDrills.map((drill) => (
        <article
          key={drill.name}
          className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm"
        >
          <header className="space-y-1">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Focus Drill</p>
            <h3 className="font-display text-xl text-ink">{drill.name}</h3>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {drill.duration}
            </p>
          </header>
          <p className="text-sm text-slate-600">{drill.objective}</p>
          <ol className="flex-1 list-decimal space-y-2 pl-5 text-sm text-slate-600">
            {drill.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      ))}
    </div>
  );
}
