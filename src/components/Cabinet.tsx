"use client";

import { order } from "@/data/order";
import { countPriced } from "@/lib/money";
import { useScenario } from "@/lib/useScenario";
import { getScenario, isInvoiceAvailable, isOfferVisible } from "@/lib/statuses";
import { DemoSwitcher } from "./DemoSwitcher";
import { InvoiceCard } from "./InvoiceCard";
import { ItemsSection } from "./ItemsSection";
import { OrderHeader } from "./OrderHeader";
import { PartiesCard } from "./PartiesCard";
import { PaymentCard } from "./PaymentCard";
import { StatusTimeline } from "./StatusTimeline";

export function Cabinet() {
  const [scenarioId, setScenario] = useScenario();
  const scenario = getScenario(scenarioId);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Перейти к содержимому
      </a>

      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <p className="text-sm font-bold">Кабинет покупателя</p>
          <p className="rounded-full bg-warn-soft px-3 py-1 text-xs font-semibold text-warn-ink">
            Учебный прототип · данные вымышленные
          </p>
        </div>
      </div>

      <main id="main" className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-6">
        <DemoSwitcher current={scenario.id} onChange={setScenario} />

        <OrderHeader order={order} scenario={scenario} onConfirmOffer={() => setScenario("invoice")} />

        <StatusTimeline current={scenario.processing} />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          <PaymentCard order={order} payment={scenario.payment} />
          <InvoiceCard
            invoice={order.invoice} available={isInvoiceAvailable(scenario.processing)}
            pricedCount={countPriced(order.items)}
          />
          <PartiesCard payer={order.payer} />
        </div>

        <ItemsSection order={order} offerVisible={isOfferVisible(scenario.processing)} />
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-2 text-xs text-muted sm:px-6">
        <p>
          Все реквизиты и документы учебные, счёт не предназначен для оплаты. Прототип работает без
          бэкенда на статических данных.
        </p>
      </footer>
    </>
  );
}
