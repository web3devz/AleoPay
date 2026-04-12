import React from 'react';
import { useMemo, useState } from 'react';
import { explorerTxUrl } from '../services/explorer';
import { copyText } from '../utils/clipboard';

export default function TxHistoryPanel({ history, onRefresh }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return history;
    return history.filter((h) => (h.status || '').toLowerCase() === filter);
  }, [history, filter]);

  function onExport() {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aleopay-tx-history.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function onCopy(v) {
    await copyText(v || '');
  }

  return (
    <article className="card" style={{ marginTop: 14 }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Recent Transactions (local)</h3>
        <div className="row">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ maxWidth: 160 }}>
            <option value="all">All</option>
            <option value="accepted">Accepted</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="rejected">Rejected</option>
          </select>
          <button className="btn" onClick={onRefresh}>Refresh Status</button>
          <button className="btn" onClick={onExport}>Export JSON</button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <small>No history for selected filter</small>
      ) : (
        <div className="table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Status</th>
                <th>Time</th>
                <th>TX</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((h, idx) => {
                const rowId = `${h.at}-${idx}`;
                const isOpen = expanded === rowId;
                return (
                  <tbody key={rowId}>
                    <tr>
                      <td>{h.action}</td>
                      <td>{h.status}</td>
                      <td>{new Date(h.at).toLocaleString()}</td>
                      <td>{h.tx ? <a href={explorerTxUrl(h.tx)} target="_blank" rel="noreferrer">view</a> : <small>n/a</small>}</td>
                      <td>
                        <button className="btn" onClick={() => setExpanded(isOpen ? null : rowId)}>{isOpen ? 'Hide' : 'Details'}</button>
                        {h.tx && <button className="btn" onClick={() => onCopy(h.tx)} style={{ marginLeft: 6 }}>Copy TX</button>}
                      </td>
                    </tr>
                    {isOpen && (
                      <tr>
                        <td colSpan={5}>
                          <div className="details-box">
                            <small><strong>Action:</strong> {h.action}</small><br />
                            <small><strong>Status:</strong> {h.status}</small><br />
                            <small><strong>Timestamp:</strong> {new Date(h.at).toISOString()}</small><br />
                            <small><strong>TX:</strong> {h.tx || 'N/A'}</small>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}
