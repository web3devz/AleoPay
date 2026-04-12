import React from 'react';
import InputField from './InputField';

export default function FeeField({ value, onChange, label = 'Fee (microcredits)' }) {
  return <InputField label={label} value={value} onChange={onChange} placeholder="250000" />;
}
