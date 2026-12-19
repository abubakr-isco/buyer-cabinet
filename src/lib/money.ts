import type { OrderItem } from "./types";

const rub = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

const rubWithKopecks = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const plain = new Intl.NumberFormat("ru-RU");

/**
 * Intl разделяет разряды неразрывным пробелом (U+00A0 / U+202F), а перед
 * знаком ₽ ставит U+00A0. Нормализуем всё к одному U+00A0, чтобы строка
 * не переносилась и одинаково вела себя в тестах и в браузере.
 */
function nbsp(s: string): string {
  return s.replace(/[\u202f\u00a0]/g, "\u00a0");
}

/** 13178600 → «131 786 ₽». Копейки показываем, только если они есть. */
export function formatRub(kopecks: number): string {
  const hasKopecks = kopecks % 100 !== 0;
  const fmt = hasKopecks ? rubWithKopecks : rub;
  return nbsp(fmt.format(kopecks / 100));
}

/** Целое число с разрядами: 32 → «32», 1234 → «1 234». */
export function formatNumber(value: number): string {
  return nbsp(plain.format(value));
}

/** Количество с единицей: «8 шт.». */
export function formatQuantity(quantity: number, unit: string): string {
  return `${formatNumber(quantity)}\u00a0${unit}`;
}

const dateFmt = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** '2026-12-20' → «20 декабря 2026 г.». Некорректная дата → null. */
export function formatDateRu(iso: string): string | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return nbsp(dateFmt.format(d));
}

/** Позиция подобрана и имеет и цену, и сумму. */
export function isPriced(
  item: OrderItem,
): item is OrderItem & { unitPriceKopecks: number; lineTotalKopecks: number } {
  return (
    item.status === "matched" &&
    item.unitPriceKopecks !== null &&
    item.lineTotalKopecks !== null
  );
}

/** Сумма по оценённым позициям, в копейках. Неподобранные не учитываются. */
export function sumPriced(items: readonly OrderItem[]): number {
  return items.reduce(
    (acc, item) => (isPriced(item) ? acc + item.lineTotalKopecks : acc),
    0,
  );
}

export function countPriced(items: readonly OrderItem[]): number {
  return items.filter(isPriced).length;
}

/** Строки, где сумма не равна количеству × цене (для проверки данных). */
export function findLineMismatches(items: readonly OrderItem[]): number[] {
  return items
    .filter(isPriced)
    .filter((i) => i.quantity * i.unitPriceKopecks !== i.lineTotalKopecks)
    .map((i) => i.id);
}
