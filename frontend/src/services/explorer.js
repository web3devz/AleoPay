import { config } from '../config';

async function tryFetch(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function getTransaction(txId) {
  const base = config.explorerBase.replace(/\/$/, '');
  const candidates = [
    `${base}/transaction/${txId}`,
    `${base}/transactions/${txId}`
  ];

  for (const c of candidates) {
    try {
      return await tryFetch(c);
    } catch {
      // try next
    }
  }
  throw new Error('Failed to fetch transaction from explorer');
}

export function explorerTxUrl(txId) {
  return `https://explorer.provable.com/transaction/${txId}`;
}
