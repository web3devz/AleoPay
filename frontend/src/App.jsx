import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import WalletBar from './components/WalletBar';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <section className="container section" id="wallet">
        <WalletBar />
      </section>
      <Dashboard />
    </>
  );
}
