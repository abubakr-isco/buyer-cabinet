import type { Order } from "@/lib/types";
import { DownloadIcon } from "./Icons";

interface Props {
  invoice: Order["invoice"];
  available: boolean;
  pricedCount: number;
}

export function InvoiceCard({ invoice, available, pricedCount }: Props) {
  return (
    <section
      aria-labelledby="invoice-title"
      className="flex flex-col rounded-2xl border border-line bg-surface p-4 sm:p-5"
    >
      <h2 id="invoice-title" className="text-lg font-semibold">
        Счёт
      </h2>

      <p className="mt-3 inline-flex w-fit rounded-full bg-warn-soft px-3 py-1 text-xs font-bold text-warn-ink">
        Учебный счёт — не для оплаты
      </p>

      <p className="mt-3 text-sm text-muted">
        Номер счёта: <span className="tnum font-semibold text-ink">{invoice.number}</span>
      </p>

      {available ? (
        <>
          <p className="mt-2 text-sm">
            Счёт сформирован по {pricedCount}{"\u00a0"}подобранным позициям.
          </p>
          {/* Обычная ссылка с атрибутом download: работает без JS и в статическом экспорте */}
          <a
            href="/invoice-demo.pdf"
            download={invoice.filename}
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-ink sm:w-fit"
          >
            <DownloadIcon className="size-5" />
            Скачать счёт (PDF)
          </a>
        </>
      ) : (
        <>
          <p className="mt-2 text-sm">
            Счёт появится после того, как вы подтвердите предложение и мы его выставим.
          </p>
          <button
            type="button"
            disabled
            className="mt-4 inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-line-strong bg-wait-soft px-4 py-2 text-sm font-semibold text-muted sm:w-fit"
          >
            <DownloadIcon className="size-5" />
            Скачать счёт (PDF)
          </button>
          <p className="mt-2 text-xs text-muted">Кнопка станет доступна, когда счёт будет выставлен.</p>
        </>
      )}
    </section>
  );
}
