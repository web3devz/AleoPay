import { useEffect, useState } from 'react';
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

  function append(entry) {
    setHistory((prev) => [{ at: Date.now(), ...entry }, ...prev].slice(0, 20));
  }

  async function refreshStatuses() {
    const updated = await Promise.all(
      history.map(async (h) => {
        if (!h.tx || h.status === 'accepted' || h.status === 'rejected' || h.status === 'failed') return h;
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

  return { history, append, refreshStatuses };
}
