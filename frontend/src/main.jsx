import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { WalletProviders } from './wallet';
import ErrorBoundary from './components/ErrorBoundary';

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <WalletProviders>
      <App />
    </WalletProviders>
  </ErrorBoundary>
);
