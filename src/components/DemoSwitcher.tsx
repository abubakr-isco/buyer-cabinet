import { SCENARIOS, type ScenarioId } from "@/lib/statuses";

interface Props {
  current: ScenarioId;
  onChange: (id: ScenarioId) => void;
}

export function DemoSwitcher({ current, onChange }: Props) {
  return (
    <section
      aria-labelledby="demo-title"
      className="rounded-xl border-2 border-dashed border-line-strong bg-surface/70 p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id="demo-title" className="text-sm font-semibold">
          <span className="mr-2 rounded bg-ink px-1.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
            Демо
          </span>
          Демо: состояние заявки
        </h2>
        <p className="text-xs text-muted">
          Переключает интерфейс целиком. Состояние сохраняется в адресе:{" "}
          <code className="rounded bg-wait-soft px-1">?state={current}</code>
        </p>
      </div>
      <div role="group" aria-labelledby="demo-title" className="mt-3 flex flex-wrap gap-2">
        {SCENARIOS.map((s, i) => {
          const active = s.id === current;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(s.id)}
              className={
                "min-h-10 rounded-lg border px-3 py-1.5 text-left text-sm font-medium transition-colors " +
                (active
                  ? "border-accent bg-accent text-white"
                  : "border-line-strong bg-surface text-ink hover:border-accent hover:bg-accent-soft")
              }
            >
              <span className="tnum mr-1.5 opacity-70">{i + 1}.</span>
              {s.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
