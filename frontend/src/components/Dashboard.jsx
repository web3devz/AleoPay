import React from 'react';
import { useState } from 'react';
import { useWallet } from '@provablehq/aleo-wallet-adaptor-react';
import { Network } from '@provablehq/aleo-types';
import { explorerTxUrl } from '../services/explorer';
import { config, configIssues } from '../config';
import Toast from './Toast';
import TxHistoryPanel from './TxHistoryPanel';
import EvidencePanel from './EvidencePanel';
import JudgeModePanel from './JudgeModePanel';
import PresentationModeBar from './PresentationModeBar';
import SubmissionPanel from './SubmissionPanel';
import QAOverlay from './QAOverlay';
import InputField from './forms/InputField';
import AddressField from './forms/AddressField';
import FeeField from './forms/FeeField';
import { useTxHistory } from '../hooks/useTxHistory';
import { isAleoAddress, isFieldInt, isPositiveInt, parsePayrollLines } from '../utils/validation';

const railMap = {
  credits: { program: 'zkpay_credits.aleo', fn: 'settle_credits', suffix: 'u64' },
  usdcx: { program: 'zkpay_usdcx.aleo', fn: 'settle_usdcx', suffix: 'u128' },
  usad: { program: 'zkpay_usad.aleo', fn: 'settle_usad', suffix: 'u128' },
  usdt: { program: 'zkpay_usdt.aleo', fn: 'settle_usdt', suffix: 'u128' },
  eurc: { program: 'zkpay_eurc.aleo', fn: 'settle_eurc', suffix: 'u128' },
  pyusd: { program: 'zkpay_pyusd.aleo', fn: 'settle_pyusd', suffix: 'u128' }
};

export default function Dashboard() {
  const { connected, address, network, switchNetwork, executeTransaction, transactionStatus } = useWallet();
  const merchant = address || 'aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc';

  const [targetNetwork, setTargetNetwork] = useState((config.network || 'testnet').toLowerCase());
  const [payer, setPayer] = useState('');
  const [amount, setAmount] = useState('100');
  const [dueAt, setDueAt] = useState('2000000000');
  const [proofVerifier, setProofVerifier] = useState('');
  const [proofCode, setProofCode] = useState('123456');
  const [payrollRaw, setPayrollRaw] = useState('');
  const [rail, setRail] = useState('credits');
  const [railPayer, setRailPayer] = useState('');
  const [railAmount, setRailAmount] = useState('50');

  const [feeCreate, setFeeCreate] = useState('300000');
  const [feePayroll, setFeePayroll] = useState('500000');
  const [feeProof, setFeeProof] = useState('250000');
  const [feeRail, setFeeRail] = useState('250000');
  const [privateFee, setPrivateFee] = useState(false);

  const [state, setState] = useState({ loading: false, tempTx: '', finalTx: '', status: '', error: '' });
  const [toast, setToast] = useState({ type: 'info', message: '' });
  const [presentationMode, setPresentationMode] = useState(false);
  const [qaOpen, setQaOpen] = useState(false);
  const { history, append: appendHistory, refreshStatuses, hasPending } = useTxHistory();

  const netLabel = String(network || '').toLowerCase();
  const networkMismatch = connected && netLabel && !netLabel.includes(targetNetwork);

  function nowU32() { return `${Math.floor(Date.now() / 1000)}u32`; }
  function randomField() { return `${Math.floor(Math.random() * 10 ** 9)}field`; }
  function setError(msg) { setState((s) => ({ ...s, error: msg })); setToast({ type: 'error', message: msg }); }
  function setSuccess(msg) { setToast({ type: 'success', message: msg }); }

  function validateConnected() {
    if (!connected) {
      setError('Connect wallet first.');
      return false;
    }
    if (networkMismatch) {
      setError(`Wallet network mismatch. Expected ${targetNetwork}.`);
      return false;
    }
    return true;
  }

  async function runTx(action, options) {
    try {
      setState({ loading: true, tempTx: '', finalTx: '', status: 'Submitting...', error: '' });
      setToast({ type: 'info', message: `Submitting ${action}...` });
      const res = await executeTransaction(options);
      const temp = res?.transactionId || '';
      setState((s) => ({ ...s, tempTx: temp, status: 'Pending...' }));
      if (!temp) {
        appendHistory({ action, status: 'submitted', tx: '' });
        setState((s) => ({ ...s, loading: false, status: 'submitted' }));
        return;
      }

      for (let i = 0; i < 20; i += 1) {
        const st = await transactionStatus(temp);
        const stName = (st?.status || 'pending').toLowerCase();
        if (stName !== 'pending') {
          const finalTx = st?.transactionId || '';
          setState((s) => ({ ...s, loading: false, status: stName, finalTx, error: st?.error || '' }));
          appendHistory({ action, status: stName, tx: finalTx || temp });
          if (stName === 'accepted') setSuccess(`${action} accepted ✅`);
          else setError(st?.error || `${action} ${stName}`);
          return;
        }
        await new Promise((r) => setTimeout(r, 1200));
      }
      appendHistory({ action, status: 'pending-timeout', tx: temp });
      setState((s) => ({ ...s, loading: false, status: 'pending-timeout' }));
      setToast({ type: 'info', message: 'Still pending. Check explorer.' });
    } catch (e) {
      setState({ loading: false, tempTx: '', finalTx: '', status: 'failed', error: e?.message || 'Transaction failed' });
      appendHistory({ action, status: 'failed', tx: '', error: e?.message || 'Transaction failed' });
      setError(e?.message || 'Transaction failed');
    }
  }

  async function onSwitchNetwork() {
    try {
      if (!switchNetwork) return setError('Wallet does not support switchNetwork. Switch manually in wallet.');
      await switchNetwork(targetNetwork === 'mainnet' ? Network.MAINNET : Network.TESTNET);
      setSuccess(`Switched network request sent: ${targetNetwork}`);
    } catch (e) {
      setError(e?.message || 'Failed to switch network');
    }
  }

  async function onCreateInvoice() {
    if (!validateConnected()) return;
    if (!isAleoAddress(payer)) return setError('Invalid payer address');
    if (!isPositiveInt(amount) || !isPositiveInt(dueAt)) return setError('Amount and due time must be positive integers');
    if (!isPositiveInt(feeCreate)) return setError('Invalid create fee');

    await runTx('create_invoice', {
      program: config.programs.core,
      function: 'create_invoice',
      inputs: [randomField(), merchant, payer, `${amount}u64`, `${dueAt}u32`, nowU32()],
      fee: Number(feeCreate),
      privateFee
    });
  }

  async function onIssueProof() {
    if (!validateConnected()) return;
    if (!isAleoAddress(proofVerifier)) return setError('Invalid verifier address');
    if (!isFieldInt(proofCode)) return setError('Proof code must be integer field');
    if (!isPositiveInt(feeProof)) return setError('Invalid proof fee');

    await runTx('issue_support_proof', {
      program: config.programs.core,
      function: 'issue_support_proof',
      inputs: [randomField(), merchant, proofVerifier, `${proofCode}field`, nowU32()],
      fee: Number(feeProof),
      privateFee
    });
  }

  async function onRunPayroll10() {
    if (!validateConnected()) return;
    if (!isPositiveInt(feePayroll)) return setError('Invalid payroll fee');

    const lines = parsePayrollLines(payrollRaw);
    if (lines.length !== 10) return setError('Provide exactly 10 payroll lines as: address,amount');
    if (lines.some((x) => !isAleoAddress(x.employee) || !isPositiveInt(x.amount))) {
      return setError('Each payroll line must be valid: aleo1...,amount');
    }

    await runTx('run_payroll_10', {
      program: config.programs.core,
      function: 'run_payroll_10',
      inputs: [randomField(), merchant, nowU32(), ...lines.map((x) => `{ employee: ${x.employee}, amount: ${x.amount}u64 }`)],
      fee: Number(feePayroll),
      privateFee
    });
  }

  async function onSettleRail() {
    if (!validateConnected()) return;
    const selected = railMap[rail];
    if (!selected) return;
    if (!isAleoAddress(railPayer)) return setError('Invalid rail payer address');
    if (!isPositiveInt(railAmount)) return setError('Rail amount must be positive integer');
    if (!isPositiveInt(feeRail)) return setError('Invalid rail fee');

    await runTx(selected.fn, {
      program: selected.program,
      function: selected.fn,
      inputs: [randomField(), merchant, railPayer, `${railAmount}${selected.suffix}`, nowU32()],
      fee: Number(feeRail),
      privateFee
    });
  }

  return (
    <section className="container section" id="dashboard">
      <Toast type={toast.type} message={toast.message} />
      <h2>Operations Dashboard (Phase 9)</h2>
      <PresentationModeBar enabled={presentationMode} onToggle={() => setPresentationMode((v) => !v)} />

      {configIssues.length > 0 && (
        <article className="card" style={{ marginBottom: 14, borderColor: '#ff9fb0' }}>
          <h3>Config Warnings</h3>
          {configIssues.map((x) => <p key={x} style={{ color: '#ff9fb0', margin: '6px 0' }}>{x}</p>)}
        </article>
      )}
      {!presentationMode && <article className="card" style={{ marginBottom: 14 }}>
        <h3>Network Guardrails</h3>
        <div className="row">
          <label className="field-inline">
            Target Network
            <select value={targetNetwork} onChange={(e) => setTargetNetwork(e.target.value)}>
              <option value="testnet">testnet</option>
              <option value="mainnet">mainnet</option>
            </select>
          </label>
          <button className="btn" onClick={onSwitchNetwork}>Switch Wallet Network</button>
          <small>Wallet: {String(network || 'unknown')}</small>
          {networkMismatch && <small style={{ color: '#ff9fb0' }}>Mismatch</small>}
        </div>
      </article>}

      <div className="grid">
        <article className="card">
          <h3>Create Invoice</h3>
          <InputField label="Merchant (wallet)" value={merchant} readOnly />
          <AddressField label="Payer" value={payer} onChange={(e) => setPayer(e.target.value)} />
          <InputField label="Amount (u64)" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <InputField label="Due timestamp (u32)" value={dueAt} onChange={(e) => setDueAt(e.target.value)} />
          <FeeField value={feeCreate} onChange={(e) => setFeeCreate(e.target.value)} />
          <button className="btn primary" onClick={onCreateInvoice} disabled={state.loading}>Execute create_invoice</button>
        </article>

        <article className="card">
          <h3>Payroll Batch (10)</h3>
          <InputField label="Merchant (wallet)" value={merchant} readOnly />
          <label className="field">
            <span>CSV lines (address,amount)</span>
            <textarea rows="6" value={payrollRaw} onChange={(e) => setPayrollRaw(e.target.value)} placeholder="aleo1...,100" />
          </label>
          <FeeField value={feePayroll} onChange={(e) => setFeePayroll(e.target.value)} />
          <button className="btn primary" onClick={onRunPayroll10} disabled={state.loading}>Execute run_payroll_10</button>
        </article>

        <article className="card">
          <h3>Issue Support Proof</h3>
          <InputField label="Merchant (wallet)" value={merchant} readOnly />
          <AddressField label="Verifier" value={proofVerifier} onChange={(e) => setProofVerifier(e.target.value)} />
          <InputField label="Proof code (field int)" value={proofCode} onChange={(e) => setProofCode(e.target.value)} />
          <FeeField value={feeProof} onChange={(e) => setFeeProof(e.target.value)} />
          <button className="btn primary" onClick={onIssueProof} disabled={state.loading}>Execute issue_support_proof</button>
        </article>
      </div>

      <article className="card" style={{ marginTop: 14 }}>
        <h3>Token Rails Settlement</h3>
        <div className="row">
          {Object.keys(railMap).map((k) => (
            <button key={k} className={`btn ${rail === k ? 'primary' : ''}`} onClick={() => setRail(k)}>{k.toUpperCase()}</button>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', marginTop: 10 }}>
          <InputField label="Merchant" value={merchant} readOnly />
          <AddressField label="Payer" value={railPayer} onChange={(e) => setRailPayer(e.target.value)} />
          <InputField label={`Amount (${railMap[rail].suffix})`} value={railAmount} onChange={(e) => setRailAmount(e.target.value)} />
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <FeeField value={feeRail} onChange={(e) => setFeeRail(e.target.value)} />
          <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={privateFee} onChange={(e) => setPrivateFee(e.target.checked)} /> private fee
          </label>
          <button className="btn primary" onClick={onSettleRail} disabled={state.loading}>Execute {railMap[rail].fn}</button>
        </div>
      </article>

      <article className="card" style={{ marginTop: 14 }}>
        <h3>Transaction Status</h3>
        <small>Status: {state.status || 'idle'}</small><br />
        {state.tempTx && <small>Temp TX: {state.tempTx}</small>}<br />
        {state.finalTx && <a href={explorerTxUrl(state.finalTx)} target="_blank" rel="noreferrer">Final TX: {state.finalTx}</a>}
        {state.error && <p style={{ color: '#ff9fb0' }}>{state.error}</p>}
      </article>

      <div className="row" style={{justifyContent:'space-between', marginTop: 10}}>{hasPending && <small>Auto-refresh active for pending transactions...</small>}<button className="btn" onClick={() => setQaOpen(true)}>Open QA Gate</button></div>
      <TxHistoryPanel history={history} onRefresh={refreshStatuses} />
      <EvidencePanel history={history} />
      <JudgeModePanel />
      <SubmissionPanel />
      <QAOverlay open={qaOpen} onClose={() => setQaOpen(false)} />
    </section>
  );
}
