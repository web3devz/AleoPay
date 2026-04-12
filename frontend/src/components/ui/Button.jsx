import React from 'react';

export default function Button({ children, variant = 'default', className = '', ...props }) {
  return (
    <button className={`ui-btn ui-btn--${variant} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
