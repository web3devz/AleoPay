import { useEffect, useMemo, useState } from 'react';
import { getTransaction } from '../services/explorer';

const HISTORY_KEY = 'aleopay.tx.history.v1';

export function useTxHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
  }, [history]);

  const hasPending = useMemo(
    () => history.some((h) => ['pending', 'pending-timeout', 'submitted'].includes((h.status || '').toLowerCase())),
    [history]
  );

  useEffect(() => {
    if (!hasPending) return;
    const id = setInterval(() => {
      refreshStatuses();
    }, 7000);
    return () => clearInterval(id);
  }, [hasPending, history]);

  function append(entry) {
    setHistory((prev) => [{ at: Date.now(), ...entry }, ...prev].slice(0, 20));
  }

  async function refreshStatuses() {
    const updated = await Promise.all(
      history.map(async (h) => {
        const st = (h.status || '').toLowerCase();
        if (!h.tx || ['accepted', 'rejected', 'failed'].includes(st)) return h;
        try {
          const tx = await getTransaction(h.tx);
          const status = (tx?.status || tx?.execution?.status || h.status || '').toLowerCase();
          return { ...h, status: status || h.status };
        } catch {
          return h;
        }
      })
    );
    setHistory(updated);
  }

  return { history, append, refreshStatuses, hasPending };
}
