import { describe, expect, it } from "vitest";
import { order } from "@/data/order";
import {
  countPriced,
  findLineMismatches,
  formatDateRu,
  formatNumber,
  formatQuantity,
  formatRub,
  isPriced,
  sumPriced,
} from "../money";
import type { OrderItem } from "../types";

const NB = "\u00a0";

describe("formatRub", () => {
  it("форматирует итог заявки как «131 786 ₽»", () => {
    expect(formatRub(13178600)).toBe(`131${NB}786${NB}₽`);
  });
  it("не показывает нулевые копейки", () => {
    expect(formatRub(203800)).toBe(`2${NB}038${NB}₽`);
  });
  it("показывает ненулевые копейки", () => {
    expect(formatRub(203850)).toBe(`2${NB}038,50${NB}₽`);
  });
  it("форматирует ноль и малые суммы", () => {
    expect(formatRub(0)).toBe(`0${NB}₽`);
    expect(formatRub(5)).toBe(`0,05${NB}₽`);
  });
  it("использует только неразрывные пробелы", () => {
    expect(formatRub(123456700)).not.toMatch(/[\u202f ]/);
  });
});

describe("formatNumber / formatQuantity", () => {
  it("разделяет разряды", () => {
    expect(formatNumber(1234567)).toBe(`1${NB}234${NB}567`);
  });
  it("склеивает количество и единицу неразрывным пробелом", () => {
    expect(formatQuantity(32, "шт.")).toBe(`32${NB}шт.`);
  });
});

describe("formatDateRu", () => {
  it("форматирует дату по-русски", () => {
    expect(formatDateRu("2026-12-20")).toBe("20 декабря 2026 г.");
  });
  it("возвращает null для некорректной даты", () => {
    expect(formatDateRu("не дата")).toBeNull();
  });
});

describe("расчёт сумм по учебной заявке", () => {
  it("сумма 9 подобранных позиций равна 131 786 ₽", () => {
    expect(sumPriced(order.items)).toBe(13178600);
    expect(sumPriced(order.items)).toBe(order.totalKopecks);
  });
  it("подобрано 9 позиций из 10", () => {
    expect(order.items).toHaveLength(10);
    expect(countPriced(order.items)).toBe(9);
    expect(order.processedCount).toBe(9);
    expect(order.totalCount).toBe(10);
  });
  it("в каждой строке сумма = количество × цена", () => {
    expect(findLineMismatches(order.items)).toEqual([]);
  });
  it("неподобранная позиция не имеет цены и суммы (а не 0)", () => {
    const pending = order.items.filter((i) => i.status === "pending");
    expect(pending).toHaveLength(1);
    expect(pending[0].unitPriceKopecks).toBeNull();
    expect(pending[0].lineTotalKopecks).toBeNull();
    expect(isPriced(pending[0])).toBe(false);
  });
});

describe("sumPriced: граничные случаи", () => {
  const base: OrderItem = {
    id: 1,
    clientName: "x",
    supplierName: "y",
    supplierSku: "s",
    quantity: 1,
    unit: "шт.",
    unitPriceKopecks: 100,
    lineTotalKopecks: 100,
    shippingEta: null,
    status: "matched",
  };
  it("пустой список даёт 0", () => {
    expect(sumPriced([])).toBe(0);
  });
  it("игнорирует pending, даже если в нём случайно есть сумма", () => {
    expect(sumPriced([base, { ...base, id: 2, status: "pending" }])).toBe(100);
  });
  it("игнорирует matched без суммы", () => {
    expect(sumPriced([{ ...base, lineTotalKopecks: null }])).toBe(0);
  });
  it("находит расхождение qty × цена", () => {
    expect(findLineMismatches([{ ...base, quantity: 2 }])).toEqual([1]);
  });
});
