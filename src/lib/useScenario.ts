"use client";

import { useCallback, useSyncExternalStore } from "react";
import { type ScenarioId, parseScenarioId } from "./statuses";

const EVENT = "scenario-change";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function getSnapshot(): string {
  return new URLSearchParams(window.location.search).get("state") ?? "";
}

/**
 * Демо-состояние хранится в query-параметре ?state=...
 * Читаем его через useSyncExternalStore: на сервере (при сборке) отдаётся
 * состояние по умолчанию, после гидрации подхватывается значение из URL.
 */
export function useScenario(): [ScenarioId, (id: ScenarioId) => void] {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => "");
  const setScenario = useCallback((id: ScenarioId) => {
    const url = new URL(window.location.href);
    url.searchParams.set("state", id);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [parseScenarioId(raw), setScenario];
}
