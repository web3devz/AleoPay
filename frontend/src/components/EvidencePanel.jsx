import React from 'react';
export default function EvidencePanel({ history }) {
  const accepted = history.filter((h) => (h.status || '').toLowerCase() === 'accepted');

  function exportEvidence() {
    const payload = {
      generatedAt: new Date().toISOString(),
      summary: {
        total: history.length,
        accepted: accepted.length,
        pending: history.filter((h) => (h.status || '').toLowerCase().includes('pending')).length,
        failed: history.filter((h) => ['failed', 'rejected'].includes((h.status || '').toLowerCase())).length
      },
      acceptedTransactions: accepted
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aleopay-submission-evidence.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <article className="card" style={{ marginTop: 14 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3>Submission Evidence</h3>
        <button className="btn" onClick={exportEvidence}>Generate Evidence JSON</button>
      </div>
      <small>Total tx: {history.length} • Accepted: {accepted.length}</small>
    </article>
  );
}
