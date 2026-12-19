import { describe, expect, it } from "vitest";
import {
  DEFAULT_SCENARIO_ID,
  PAYMENT_STATUSES,
  PROCESSING_STEPS,
  SCENARIOS,
  getScenario,
  isInvoiceAvailable,
  isOfferVisible,
  parseScenarioId,
  stepState,
} from "../statuses";

describe("цепочка статусов", () => {
  it("у каждого шага есть название, пояснение и флаг действия", () => {
    for (const s of PROCESSING_STEPS) {
      expect(s.title.length).toBeGreaterThan(0);
      expect(s.what.length).toBeGreaterThan(0);
      expect(typeof s.actionRequired).toBe("boolean");
    }
    for (const p of Object.values(PAYMENT_STATUSES)) {
      expect(p.title.length).toBeGreaterThan(0);
      expect(p.what.length).toBeGreaterThan(0);
    }
  });
  it("id шагов уникальны", () => {
    const ids = PROCESSING_STEPS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("демо-состояния", () => {
  it("их не меньше четырёх, id уникальны", () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
  });
  it("ссылаются на существующие шаги и статусы оплаты", () => {
    for (const sc of SCENARIOS) {
      expect(PROCESSING_STEPS.some((s) => s.id === sc.processing)).toBe(true);
      expect(PAYMENT_STATUSES[sc.payment]).toBeDefined();
    }
  });
  it("действие клиента указано ровно там, где оно требуется", () => {
    for (const sc of SCENARIOS) {
      const step = PROCESSING_STEPS.find((s) => s.id === sc.processing)!;
      const needs = step.actionRequired || PAYMENT_STATUSES[sc.payment].actionRequired;
      expect(sc.action !== null).toBe(needs);
    }
  });
  it("оплата не бывает «оплачено» до выставления счёта", () => {
    for (const sc of SCENARIOS) {
      if (!isInvoiceAvailable(sc.processing)) {
        expect(sc.payment).toBe("not_invoiced");
      }
      if (sc.payment !== "not_invoiced") {
        expect(isInvoiceAvailable(sc.processing)).toBe(true);
      }
    }
  });
  it("состояние по умолчанию существует", () => {
    expect(getScenario(DEFAULT_SCENARIO_ID).id).toBe(DEFAULT_SCENARIO_ID);
  });
});

describe("parseScenarioId", () => {
  it("принимает известные значения", () => {
    expect(parseScenarioId("offer")).toBe("offer");
  });
  it("для неизвестных, пустых и null возвращает значение по умолчанию", () => {
    expect(parseScenarioId("xxx")).toBe(DEFAULT_SCENARIO_ID);
    expect(parseScenarioId("")).toBe(DEFAULT_SCENARIO_ID);
    expect(parseScenarioId(null)).toBe(DEFAULT_SCENARIO_ID);
    expect(parseScenarioId(undefined)).toBe(DEFAULT_SCENARIO_ID);
  });
});

describe("таймлайн и доступность", () => {
  it("делит шаги на пройденные, текущий и будущие", () => {
    expect(stepState("received", "offer_ready")).toBe("done");
    expect(stepState("offer_ready", "offer_ready")).toBe("current");
    expect(stepState("shipped", "offer_ready")).toBe("upcoming");
  });
  it("счёт доступен только начиная с «Счёт выставлен»", () => {
    expect(isInvoiceAvailable("offer_ready")).toBe(false);
    expect(isInvoiceAvailable("invoice_issued")).toBe(true);
    expect(isInvoiceAvailable("shipped")).toBe(true);
  });
  it("предложение видно начиная с «Предложение готово»", () => {
    expect(isOfferVisible("matching")).toBe(false);
    expect(isOfferVisible("offer_ready")).toBe(true);
  });
});
