import React from 'react';
export default function QAOverlay({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div className="overlay-card" onClick={(e) => e.stopPropagation()}>
        <h3>Pre-Submit QA Gate</h3>
        <ol className="demo-steps">
          <li>Run one successful create_invoice transaction</li>
          <li>Run one successful run_payroll_10 transaction</li>
          <li>Run one successful issue_support_proof transaction</li>
          <li>Export tx history JSON + evidence JSON</li>
          <li>Open key tx links and verify explorer status</li>
        </ol>
        <button className="btn primary" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
