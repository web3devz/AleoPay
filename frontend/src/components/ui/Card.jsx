import React from 'react';

export default function Card({ children, className = '', ...props }) {
  return (
    <article className={`ui-card ${className}`.trim()} {...props}>
      {children}
    </article>
  );
}
