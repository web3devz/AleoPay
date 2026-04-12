import React from 'react';

export default function Field({ label, hint, children }) {
  return (
    <label className="ui-field">
      {label && <span className="ui-field__label">{label}</span>}
      {children}
      {hint && <span className="ui-field__hint">{hint}</span>}
    </label>
  );
}
