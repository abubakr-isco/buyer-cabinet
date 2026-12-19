import { PROCESSING_STEPS, type ProcessingId, stepState } from "@/lib/statuses";
import { CheckIcon } from "./Icons";

const STATE_LABEL = {
  done: "Пройден",
  current: "Текущий этап",
  upcoming: "Впереди",
} as const;

export function StatusTimeline({ current }: { current: ProcessingId }) {
  const last = PROCESSING_STEPS.length - 1;
  const isFinal = PROCESSING_STEPS[last].id === current;

  return (
    <section
      aria-labelledby="timeline-title"
      className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <h2 id="timeline-title" className="text-lg font-semibold">
        Этапы обработки заявки
      </h2>

      <ol className="mt-5 grid gap-0 lg:grid-cols-6">
        {PROCESSING_STEPS.map((step, i) => {
          const state = stepState(step.id, current);
          // последний этап, когда он текущий, — это «завершено», рисуем галочкой
          const finished = state === "done" || (state === "current" && isFinal);
          // линия к следующему шагу закрашена, если следующий шаг уже достигнут
          const lineDone =
            i < last && stepState(PROCESSING_STEPS[i + 1].id, current) !== "upcoming";

          return (
            <li
              key={step.id}
              aria-current={state === "current" ? "step" : undefined}
              className="relative flex gap-3 pb-6 last:pb-0 lg:flex-col lg:pb-0 lg:pr-3"
            >
              {i < last && (
                <span
                  aria-hidden
                  className={
                    "absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 " +
                    "lg:left-9 lg:top-[15px] lg:h-0.5 lg:w-[calc(100%-2.25rem)] " +
                    (lineDone ? "bg-accent" : "bg-line-strong")
                  }
                />
              )}
              <span
                aria-hidden
                className={
                  "relative z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold " +
                  (finished
                    ? "border-accent bg-accent text-white"
                    : state === "current"
                      ? "border-accent bg-surface text-accent ring-4 ring-accent-soft"
                      : "border-line-strong bg-surface text-muted")
                }
              >
                {finished ? <CheckIcon className="size-4" /> : i + 1}
              </span>
              <div className="min-w-0 pt-0.5 lg:pt-0">
                <p
                  className={
                    "text-sm leading-snug " +
                    (state === "upcoming" ? "text-muted" : "font-semibold text-ink")
                  }
                >
                  {/* на телефоне полное название, на desktop — короткая подпись */}
                  <span className="lg:hidden">{step.title}</span>
                  <span className="hidden lg:inline">{step.short}</span>
                </p>
                <p
                  className={
                    "mt-0.5 text-xs " +
                    (state === "current" && !isFinal
                      ? "font-semibold text-accent-ink"
                      : "text-muted")
                  }
                >
                  {state === "current" && isFinal ? "Завершено" : STATE_LABEL[state]}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
