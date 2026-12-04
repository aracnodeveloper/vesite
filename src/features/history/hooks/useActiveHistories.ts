import { useCallback, useEffect, useState } from "react";
import type { HistoryItem } from "../types/History";
import { HISTORIES_CHANGED_EVENT, historyService } from "../services/historyService";

const isAvailable = (history: HistoryItem) => {
  if (!history.isActive) return false;
  if (!history.expiresAt) return true;
  const expiration = Date.parse(history.expiresAt);
  return Number.isNaN(expiration) || expiration > Date.now();
};

// Peticiones en curso por biosite: el aro de historias y la portada del avatar
// se montan a la vez y comparten la misma
const pending = new Map<string, Promise<HistoryItem[]>>();

const fetchActive = (biositeId: string) => {
  let request = pending.get(biositeId);
  if (!request) {
    request = historyService
      .listActiveByBiosite(biositeId)
      .then((items) => items.filter(isAvailable))
      .finally(() => pending.delete(biositeId));
    pending.set(biositeId, request);
  }
  return request;
};

/**
 * Historias visibles (activas y sin caducar) de un biosite; se recargan cuando
 * el editor crea, edita o borra una. Sin `biositeId` devuelve una lista vacía.
 */
export const useActiveHistories = (biositeId?: string) => {
  const [histories, setHistories] = useState<HistoryItem[]>([]);

  const loadHistories = useCallback(async () => {
    if (!biositeId) {
      setHistories([]);
      return;
    }
    try {
      setHistories(await fetchActive(biositeId));
    } catch {
      setHistories([]);
    }
  }, [biositeId]);

  useEffect(() => {
    void loadHistories();
  }, [loadHistories]);

  useEffect(() => {
    const handleChange = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (!detail?.biositeId || detail.biositeId === biositeId) {
        void loadHistories();
      }
    };
    window.addEventListener(HISTORIES_CHANGED_EVENT, handleChange);
    return () => {
      window.removeEventListener(HISTORIES_CHANGED_EVENT, handleChange);
    };
  }, [biositeId, loadHistories]);

  return histories;
};
