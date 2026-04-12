import { explorerTxUrl } from '../services/explorer';

export default function TxHistoryPanel({ history, onRefresh }) {
  return (
    <article className="card" style={{ marginTop: 14 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3>Recent Transactions (local)</h3>
        <button className="btn" onClick={onRefresh}>Refresh Status</button>
      </div>
      {history.length === 0 ? <small>No history yet</small> : history.map((h, idx) => (
        <div key={`${h.at}-${idx}`} className="tx-row">
          <strong>{h.action} • {h.status}</strong>
          {h.tx ? (
            <a href={explorerTxUrl(h.tx)} target="_blank" rel="noreferrer">{h.tx}</a>
          ) : (
            <small>{new Date(h.at).toLocaleString()}</small>
          )}
        </div>
      ))}
    </article>
  );
}
