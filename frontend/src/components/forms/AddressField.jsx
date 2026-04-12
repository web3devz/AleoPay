import React from 'react';
import InputField from './InputField';

export default function AddressField(props) {
  return <InputField {...props} placeholder={props.placeholder || 'aleo1...'} />;
}
