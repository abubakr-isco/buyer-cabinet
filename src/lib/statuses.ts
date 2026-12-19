/**
 * Модель статусов кабинета покупателя.
 *
 * Два независимых процесса:
 *  1) обработка заявки (processing) — линейная цепочка из 6 шагов;
 *  2) оплата (payment) — отдельный набор из 4 статусов.
 * Демо-состояние (scenario) задаёт пару «шаг обработки + статус оплаты».
 */

export type ProcessingId =
  | "received"
  | "matching"
  | "offer_ready"
  | "invoice_issued"
  | "assembling"
  | "shipped";

export interface ProcessingStep {
  id: ProcessingId;
  /** Название для покупателя (крупно). */
  title: string;
  /** Короткая подпись для таймлайна. */
  short: string;
  /** Что происходит сейчас. */
  what: string;
  /** Нужно ли действие покупателя на этом шаге. */
  actionRequired: boolean;
}

export const PROCESSING_STEPS: readonly ProcessingStep[] = [
  {
    id: "received",
    title: "Заявка получена",
    short: "Получена",
    what: "Мы получили вашу заявку и передали её менеджеру.",
    actionRequired: false,
  },
  {
    id: "matching",
    title: "Подбираем товары",
    short: "Подбор",
    what: "Менеджер сопоставляет ваши позиции с товарами поставщиков и уточняет цены и сроки.",
    actionRequired: false,
  },
  {
    id: "offer_ready",
    title: "Предложение готово, ждём вашего подтверждения",
    short: "Подтверждение",
    what: "Мы подобрали товары и рассчитали цены. Заказ не пойдёт дальше, пока вы не подтвердите предложение.",
    actionRequired: true,
  },
  {
    id: "invoice_issued",
    title: "Счёт выставлен",
    short: "Счёт",
    what: "Предложение подтверждено, счёт сформирован. Сборка начнётся после полной оплаты.",
    actionRequired: true,
  },
  {
    id: "assembling",
    title: "Собираем заказ",
    short: "Сборка",
    what: "Оплата получена, мы комплектуем подобранные позиции к отгрузке.",
    actionRequired: false,
  },
  {
    id: "shipped",
    title: "Отгружено",
    short: "Отгружено",
    what: "Подобранные позиции переданы в отгрузку.",
    actionRequired: false,
  },
] as const;

export type PaymentId = "not_invoiced" | "awaiting" | "partial" | "paid";

export interface PaymentStatus {
  id: PaymentId;
  title: string;
  what: string;
  actionRequired: boolean;
}

export const PAYMENT_STATUSES: Record<PaymentId, PaymentStatus> = {
  not_invoiced: {
    id: "not_invoiced",
    title: "Счёт ещё не выставлен",
    what: "Оплачивать пока нечего: счёт появится после подтверждения предложения.",
    actionRequired: false,
  },
  awaiting: {
    id: "awaiting",
    title: "Ожидает оплаты",
    what: "Счёт выставлен, оплата ещё не поступила.",
    actionRequired: true,
  },
  partial: {
    id: "partial",
    title: "Оплачено частично",
    what: "Мы получили часть суммы. Для начала сборки нужна полная оплата счёта.",
    actionRequired: true,
  },
  paid: {
    id: "paid",
    title: "Оплачено",
    what: "Счёт оплачен полностью. Спасибо!",
    actionRequired: false,
  },
};

export type ScenarioId =
  | "received"
  | "matching"
  | "offer"
  | "invoice"
  | "partial"
  | "assembling"
  | "shipped";

export interface Scenario {
  id: ScenarioId;
  /** Подпись в демо-переключателе. */
  label: string;
  processing: ProcessingId;
  payment: PaymentId;
  /** Блок «Что дальше». */
  next: string;
  /** Что должен сделать покупатель; null, если ничего. */
  action: string | null;
}

export const SCENARIOS: readonly Scenario[] = [
  {
    id: "received",
    label: "Заявка получена",
    processing: "received",
    payment: "not_invoiced",
    next: "Менеджер начнёт подбор товаров. Мы пришлём предложение с ценами и сроками.",
    action: null,
  },
  {
    id: "matching",
    label: "Подбор товаров",
    processing: "matching",
    payment: "not_invoiced",
    next: "Когда подбор закончится, здесь появятся предложенные товары, цены и сроки отгрузки.",
    action: null,
  },
  {
    id: "offer",
    label: "Ждём подтверждения",
    processing: "offer_ready",
    payment: "not_invoiced",
    next: "Проверьте предложенные товары ниже. Если всё устраивает, подтвердите: после этого мы выставим счёт.",
    action: "Проверьте и подтвердите предложение",
  },
  {
    id: "invoice",
    label: "Счёт выставлен",
    processing: "invoice_issued",
    payment: "awaiting",
    next: "Скачайте счёт и оплатите его. Отгрузка начнётся после полной оплаты; сроки указаны у каждой позиции.",
    action: "Оплатите счёт",
  },
  {
    id: "partial",
    label: "Оплачено частично",
    processing: "invoice_issued",
    payment: "partial",
    next: "Мы получили часть оплаты. Оплатите остаток по счёту, и мы начнём сборку.",
    action: "Доплатите остаток по счёту",
  },
  {
    id: "assembling",
    label: "Сборка заказа",
    processing: "assembling",
    payment: "paid",
    next: "Мы собираем заказ. Отгрузим в сроки, указанные у позиций (считаются от оплаты).",
    action: null,
  },
  {
    id: "shipped",
    label: "Отгружено",
    processing: "shipped",
    payment: "paid",
    next: "Заказ отгружен. Если останутся вопросы по доставке, напишите менеджеру.",
    action: null,
  },
] as const;

/** Состояние по умолчанию совпадает с учебными данными: счёт есть, оплаты нет. */
export const DEFAULT_SCENARIO_ID: ScenarioId = "invoice";

export function parseScenarioId(value: string | null | undefined): ScenarioId {
  const found = SCENARIOS.find((s) => s.id === value);
  return found ? found.id : DEFAULT_SCENARIO_ID;
}

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIOS.find((s) => s.id === id) ?? getScenario(DEFAULT_SCENARIO_ID);
}

export function getStep(id: ProcessingId): ProcessingStep {
  const step = PROCESSING_STEPS.find((s) => s.id === id);
  if (!step) throw new Error(`Unknown processing step: ${id}`);
  return step;
}

export function stepIndex(id: ProcessingId): number {
  return PROCESSING_STEPS.findIndex((s) => s.id === id);
}

export type StepState = "done" | "current" | "upcoming";

/** Состояние шага относительно текущего (для таймлайна). */
export function stepState(stepId: ProcessingId, current: ProcessingId): StepState {
  const a = stepIndex(stepId);
  const b = stepIndex(current);
  if (a < b) return "done";
  if (a === b) return "current";
  return "upcoming";
}

/** Покупатель видит цены и предложенные товары, начиная с шага «Предложение готово». */
export function isOfferVisible(current: ProcessingId): boolean {
  return stepIndex(current) >= stepIndex("offer_ready");
}

/** Счёт можно скачать, начиная с шага «Счёт выставлен». */
export function isInvoiceAvailable(current: ProcessingId): boolean {
  return stepIndex(current) >= stepIndex("invoice_issued");
}
