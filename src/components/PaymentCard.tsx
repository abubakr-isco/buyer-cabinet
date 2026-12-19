import { countPriced, formatRub, sumPriced } from "@/lib/money";
import { PAYMENT_STATUSES, type PaymentId } from "@/lib/statuses";
import type { Order } from "@/lib/types";

/** Оплата отображается отдельно от обработки: у неё свой набор статусов. */
export function PaymentCard({ order, payment }: { order: Order; payment: PaymentId }) {
  const status = PAYMENT_STATUSES[payment];
  const invoiceTotal = formatRub(sumPriced(order.items));

  const tone =
    payment === "paid"
      ? "bg-accent-soft text-accent-ink"
      : status.actionRequired
        ? "bg-warn-soft text-warn-ink"
        : "bg-wait-soft text-wait-ink";

  return (
    <section
      aria-labelledby="payment-title"
      className="flex flex-col rounded-2xl border border-line bg-surface p-4 sm:p-5"
    >
      <h2 id="payment-title" className="text-lg font-semibold">
        Оплата
      </h2>
      <p
        aria-live="polite"
        className={`mt-3 inline-flex w-fit rounded-full px-3 py-1 text-sm font-bold ${tone}`}
      >
        {status.title}
      </p>
      <p className="mt-3 text-sm">{status.what}</p>

      <dl className="mt-4 border-t border-line pt-3 text-sm">
        <dt className="text-muted">
          {payment === "not_invoiced" ? "Сумма к оплате" : `Сумма счёта (подобранных позиций: ${countPriced(order.items)})`}
        </dt>
        <dd className="tnum mt-0.5 text-xl font-bold">
          {payment === "not_invoiced" ? (
            <span className="text-base font-medium text-muted">появится после выставления счёта</span>
          ) : (
            invoiceTotal
          )}
        </dd>
      </dl>
      {payment === "partial" && (
        <p className="mt-2 text-xs text-muted">
          Размер поступившей части и остаток уточняются после сверки платежей.
        </p>
      )}
      <p className="mt-auto pt-4 text-xs text-muted">
        Онлайн-оплаты в прототипе нет: счёт учебный, платить по нему не нужно.
      </p>
    </section>
  );
}
