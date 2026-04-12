import React from 'react';
import { WalletMultiButton } from '@provablehq/aleo-wallet-adaptor-react-ui';
import { useWallet } from '@provablehq/aleo-wallet-adaptor-react';

export default function WalletBar() {
  const { connected, address } = useWallet();
  return (
    <div className="wallet-bar card">
      <div>
        <h3>Wallet</h3>
        <small>{connected ? `Connected: ${address}` : 'Connect Shield wallet to execute transactions'}</small>
      </div>
      <WalletMultiButton />
    </div>
  );
}
