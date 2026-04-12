import { config } from '../config';

export async function getTransaction(txId) {
  const res = await fetch(`${config.explorerBase}/transaction/${txId}`);
  if (!res.ok) throw new Error('Failed to fetch transaction');
  return res.json();
}

export function explorerTxUrl(txId) {
  return `https://explorer.provable.com/transaction/${txId}`;
}
