import React from 'react';
export default function SubmissionPanel() {
  const checklist = [
    'Live app link works in incognito',
    'Wallet connect + core flows tested',
    'Explorer tx links included',
    'Privacy/public table attached',
    '2-3 min demo video ready',
    'README reproduction steps verified'
  ];

  return (
    <article className="card" style={{ marginTop: 14 }}>
      <h3>Submission Pack (Phase 9)</h3>
      <p className="sub">Copy these points into your hackathon form and verify all checklist items before submit.</p>
      <ul className="demo-steps">
        <li><strong>Project:</strong> AleoPay — Private Invoicing & Payroll on Aleo</li>
        <li><strong>Live now:</strong> invoice creation, payroll batch, support proof, token settlement rails</li>
        <li><strong>Evidence:</strong> deployed tx IDs + local exported evidence JSON</li>
      </ul>
      <h4>Final QA Checklist</h4>
      <ul className="demo-steps">
        {checklist.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </article>
  );
}
