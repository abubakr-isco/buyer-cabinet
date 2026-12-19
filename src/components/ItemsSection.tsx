import { countPriced, formatQuantity, formatRub, isPriced, sumPriced } from "@/lib/money";
import type { Order, OrderItem } from "@/lib/types";
import { ArrowDownIcon, ArrowRightIcon, ClockIcon } from "./Icons";

interface Props {
  order: Order;
  /** Показывать ли покупателю предложенные товары и цены (с шага «Предложение готово»). */
  offerVisible: boolean;
}

const ETA_UNKNOWN = "срок уточняется";

/** Как строка выглядит в текущем состоянии: либо подобрана, либо ждёт подбора. */
function resolve(item: OrderItem, offerVisible: boolean) {
  const priced = offerVisible && isPriced(item);
  return { priced, item: priced ? item : null };
}

function PendingBadge({ text = "Ожидает подбора" }: { text?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-wait-soft px-2.5 py-0.5 text-xs font-semibold text-wait-ink">
      <ClockIcon className="size-3.5" />
      {text}
    </span>
  );
}

export function ItemsSection({ order, offerVisible }: Props) {
  const total = order.totalCount;
  const pricedCount = offerVisible ? countPriced(order.items) : 0;
  const pendingCount = total - pricedCount;
  const sum = offerVisible ? sumPriced(order.items) : 0;

  return (
    <section aria-labelledby="items-title" className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="items-title" className="text-lg font-semibold">
          Товарные позиции
        </h2>
        <p className="text-sm text-muted">
          Подобрано{" "}
          <span className="tnum font-semibold text-ink">
            {pricedCount} из {total}
          </span>
          {pendingCount > 0 && <> · ожидает подбора: {pendingCount}</>}
        </p>
      </div>

      {/* ───── Desktop: таблица ───── */}
      <div className="mt-4 hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <caption className="sr-only">
            Позиции заявки: что вы запросили и что мы предлагаем, количество, цена, сумма и срок отгрузки
          </caption>
          <colgroup>
            <col className="w-10" />
            <col className="w-[22%]" />
            <col className="w-[27%]" />
            <col className="w-[9%]" />
            <col className="w-[12%]" />
            <col className="w-[13%]" />
            <col />
          </colgroup>
          <thead>
            <tr className="border-b-2 border-line-strong text-xs uppercase tracking-wide text-muted">
              <th scope="col" className="py-2 pr-2 font-semibold">№</th>
              <th scope="col" className="px-2 py-2 font-semibold">Вы запросили</th>
              <th scope="col" className="px-2 py-2 font-semibold">Мы предлагаем</th>
              <th scope="col" className="px-2 py-2 font-semibold">Кол-во</th>
              <th scope="col" className="px-2 py-2 text-right font-semibold">Цена за ед.</th>
              <th scope="col" className="px-2 py-2 text-right font-semibold">Сумма</th>
              <th scope="col" className="py-2 pl-3 font-semibold">Срок отгрузки</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((raw) => {
              const { priced, item } = resolve(raw, offerVisible);
              return (
                <tr
                  key={raw.id}
                  className={
                    "border-b border-line align-top " +
                    (priced ? "" : "bg-wait-soft/60")
                  }
                >
                  <td className="tnum py-3 pr-2 text-muted">{raw.id}</td>
                  <td className="px-2 py-3 font-medium">{raw.clientName}</td>
                  <td className="px-2 py-3">
                    {item ? (
                      <div className="flex gap-2">
                        <ArrowRightIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                        <div>
                          <p>{item.supplierName}</p>
                          <p className="mt-0.5 text-xs text-muted">Артикул {item.supplierSku}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-start gap-1">
                        <PendingBadge />
                        <p className="text-xs text-muted">Товар поставщика ещё не подобран</p>
                      </div>
                    )}
                  </td>
                  <td className="tnum px-2 py-3 whitespace-nowrap">
                    {formatQuantity(raw.quantity, raw.unit)}
                  </td>
                  {item ? (
                    <>
                      <td className="tnum px-2 py-3 text-right whitespace-nowrap">
                        {formatRub(item.unitPriceKopecks)}
                      </td>
                      <td className="tnum px-2 py-3 text-right font-semibold whitespace-nowrap">
                        {formatRub(item.lineTotalKopecks)}
                      </td>
                      <td className="py-3 pl-3">{item.shippingEta ?? ETA_UNKNOWN}</td>
                    </>
                  ) : (
                    <>
                      <td colSpan={2} className="px-2 py-3 text-right text-muted italic">
                        цена появится после подбора
                      </td>
                      <td className="py-3 pl-3 text-muted">{ETA_UNKNOWN}</td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ───── Mobile / планшет: карточки ───── */}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:hidden">
        {order.items.map((raw) => {
          const { priced, item } = resolve(raw, offerVisible);
          return (
            <li
              key={raw.id}
              className={
                "rounded-xl border p-3.5 " +
                (priced ? "border-line bg-surface" : "border-dashed border-line-strong bg-wait-soft/60")
              }
            >
              <p className="tnum text-xs font-semibold text-muted">Позиция {raw.id}</p>

              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted">Вы запросили</p>
              <p className="mt-0.5 font-medium">{raw.clientName}</p>

              <div className="my-2 flex items-center gap-2 text-accent" aria-hidden>
                <ArrowDownIcon className="size-4" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Мы предлагаем</p>
              {item ? (
                <>
                  <p className="mt-0.5">{item.supplierName}</p>
                  <p className="mt-0.5 text-xs text-muted">Артикул {item.supplierSku}</p>
                </>
              ) : (
                <div className="mt-1 flex flex-col items-start gap-1">
                  <PendingBadge />
                  <p className="text-xs text-muted">Товар поставщика ещё не подобран</p>
                </div>
              )}

              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-line pt-3 text-sm">
                <div>
                  <dt className="text-xs text-muted">Количество</dt>
                  <dd className="tnum font-medium">{formatQuantity(raw.quantity, raw.unit)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Срок отгрузки</dt>
                  <dd className={item ? "" : "text-muted"}>{item?.shippingEta ?? ETA_UNKNOWN}</dd>
                </div>
                {item ? (
                  <>
                    <div>
                      <dt className="text-xs text-muted">Цена за ед.</dt>
                      <dd className="tnum">{formatRub(item.unitPriceKopecks)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Сумма</dt>
                      <dd className="tnum font-bold">{formatRub(item.lineTotalKopecks)}</dd>
                    </div>
                  </>
                ) : (
                  <div className="col-span-2">
                    <dt className="text-xs text-muted">Цена</dt>
                    <dd className="text-muted italic">цена появится после подбора</dd>
                  </div>
                )}
              </dl>
            </li>
          );
        })}
      </ul>

      {/* ───── Итог ───── */}
      <div className="mt-6 rounded-xl border border-line-strong bg-paper p-4 sm:p-5">
        {offerVisible ? (
          <>
            <p className="text-sm font-semibold text-muted">
              Итого по оценённым позициям ({pricedCount} из {total})
            </p>
            <p className="tnum mt-1 text-3xl font-bold sm:text-4xl">{formatRub(sum)}</p>
            {pendingCount > 0 && (
              <p className="mt-3 flex max-w-prose gap-2 text-sm">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-wait-ink" />
                <span>
                  <strong>Это не окончательная сумма.</strong> Ещё {pendingCount === 1 ? "одна позиция ожидает" : `${pendingCount} позиции ожидают`} подбора
                  и в итог не входит{pendingCount === 1 ? "" : "ят"}. После подбора итог может измениться.
                </span>
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-muted">Итого по заявке</p>
            <p className="mt-1 text-lg font-semibold text-muted">Появится после подбора товаров</p>
            <p className="mt-2 max-w-prose text-sm">
              Пока ни одна позиция не оценена, поэтому суммы нет. Мы не показываем нулевую сумму, чтобы не вводить в заблуждение.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
