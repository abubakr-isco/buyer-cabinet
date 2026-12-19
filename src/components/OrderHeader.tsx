import { formatDateRu } from "@/lib/money";
import { type Scenario, getStep } from "@/lib/statuses";
import type { Order } from "@/lib/types";
import { AlertIcon, CheckIcon } from "./Icons";

interface Props {
  order: Order;
  scenario: Scenario;
  onConfirmOffer: () => void;
}

export function OrderHeader({ order, scenario, onConfirmOffer }: Props) {
  const step = getStep(scenario.processing);
  const date = order.createdAt ? formatDateRu(order.createdAt) : null;
  const needsAction = scenario.action !== null;

  return (
    <header className="rounded-2xl border border-line bg-surface p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Заявка <span className="tnum">№{"\u00a0"}{order.number}</span>
        </h1>
        <p className="text-sm text-muted">
          {date ? `от ${date}` : "Дата заявки не указана в учебных данных"}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
        {/* Текущий статус обработки */}
        <div aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Статус обработки
          </p>
          <p className="mt-2 text-2xl font-bold leading-tight text-accent-ink sm:text-3xl">
            {step.title}
          </p>
          <p className="mt-3 max-w-prose text-base text-ink">{step.what}</p>
        </div>

        {/* Что дальше и нужно ли действие */}
        <div
          className={
            "rounded-xl border-l-4 p-4 " +
            (needsAction
              ? "border-warn bg-warn-soft text-warn-ink"
              : "border-accent bg-accent-soft text-accent-ink")
          }
        >
          <p className="flex items-center gap-2 text-sm font-bold">
            {needsAction ? (
              <AlertIcon className="size-5 shrink-0" />
            ) : (
              <CheckIcon className="size-5 shrink-0" />
            )}
            {needsAction ? `Требуется ваше действие: ${scenario.action}` : "От вас ничего не требуется"}
          </p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider opacity-80">
            Что дальше
          </p>
          <p className="mt-1 text-sm">{scenario.next}</p>

          {scenario.processing === "offer_ready" && (
            <div className="mt-4">
              <button
                type="button"
                onClick={onConfirmOffer}
                className="min-h-11 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-ink"
              >
                Подтвердить предложение
              </button>
              <p className="mt-2 text-xs opacity-80">
                В прототипе кнопка не отправляет данные, а переводит демо в состояние «Счёт выставлен».
              </p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
