import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { WalletProviders } from './wallet';

createRoot(document.getElementById('root')).render(
  <WalletProviders>
    <App />
  </WalletProviders>
);
