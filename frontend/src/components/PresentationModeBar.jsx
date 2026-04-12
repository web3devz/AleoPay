import React from 'react';
export default function PresentationModeBar({ enabled, onToggle }) {
  return (
    <div className="presentation-bar card" style={{ marginBottom: 14 }}>
      <div>
        <strong>Presentation Mode</strong>
        <div><small>Hides noisy controls for judge-facing walkthrough.</small></div>
      </div>
      <button className="btn" onClick={onToggle}>{enabled ? 'Disable' : 'Enable'}</button>
    </div>
  );
}
