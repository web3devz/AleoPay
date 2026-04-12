import React from 'react';
export default function Hero() {
  return (
    <section className="hero container" id="hero">
      <div>
        <p className="eyebrow">Startup-grade Aleo finance rail</p>
        <h1>Private Invoicing + Payroll, built for real deployments.</h1>
        <p className="sub">AleoPay frontend for invoice lifecycle, payroll batches, and proof verification with clear contract evidence.</p>
        <div className="row">
          <button className="btn primary">Start Invoice</button>
          <button className="btn">Run Payroll</button>
        </div>
      </div>
      <div className="panel">
        <h3>Live Integrations</h3>
        <ul>
          <li>Shield wallet flow</li>
          <li>Explorer tx evidence</li>
          <li>Core + token rails</li>
        </ul>
      </div>
    </section>
  );
}
