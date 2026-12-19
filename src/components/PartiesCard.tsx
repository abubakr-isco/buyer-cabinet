import type { Order } from "@/lib/types";

/**
 * В учебных данных есть только плательщик; отдельных реквизитов покупателя нет,
 * поэтому показываем один блок и прямо говорим, что это одно лицо.
 */
export function PartiesCard({ payer }: { payer: Order["payer"] }) {
  return (
    <section
      aria-labelledby="parties-title"
      className="rounded-2xl border border-line bg-surface p-4 sm:p-5 md:col-span-2 lg:col-span-1"
    >
      <h2 id="parties-title" className="text-lg font-semibold">
        Покупатель и плательщик
      </h2>
      <p className="mt-1 text-xs text-muted">В заявке покупатель и плательщик — одно лицо.</p>

      <dl className="mt-4 text-sm">
        <dt className="text-muted">Организация</dt>
        <dd className="font-semibold">{payer.name}</dd>
        <dt className="mt-3 text-muted">ИНН</dt>
        <dd className="tnum font-semibold">{payer.inn}</dd>
      </dl>

      <details className="group mt-4 border-t border-line pt-3">
        <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 rounded text-sm font-semibold text-accent-ink [&::-webkit-details-marker]:hidden">
          <span>Все реквизиты</span>
          <span aria-hidden className="text-lg transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-muted">КПП</dt>
          <dd className="tnum">{payer.kpp}</dd>
          <dt className="text-muted">Адрес</dt>
          <dd>{payer.address}</dd>
          <dt className="text-muted">E-mail</dt>
          <dd>{payer.email}</dd>
        </dl>
        <p className="mt-3 rounded-lg bg-warn-soft p-2 text-xs text-warn-ink">{payer.note}</p>
      </details>
    </section>
  );
}
