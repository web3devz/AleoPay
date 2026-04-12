import React from 'react';
export default function InputField({ label, value, onChange, placeholder, readOnly = false, type = 'text' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} readOnly={readOnly} />
    </label>
  );
}
