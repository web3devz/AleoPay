import React from 'react';
export default function Navbar() {
  return (
    <header className="nav-wrap">
      <div className="container nav">
        <div className="brand"><span className="dot"/>AleoPay</div>
        <nav>
          <a href="#hero">Home</a>
          <a href="#wallet">Wallet</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#contracts">Contracts</a>
        </nav>
      </div>
    </header>
  );
}
