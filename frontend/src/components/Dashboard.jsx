import { useMemo, useState } from 'react';
import { useWallet } from '@provablehq/aleo-wallet-adaptor-react';
import { explorerTxUrl } from '../services/explorer';
import { config } from '../config';

const deployed = [
  ['zkpay_core_v2', 'at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv'],
  ['zkpay_credits', 'at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904'],
  ['zkpay_usdcx', 'at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t'],
  ['zkpay_usad', 'at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us'],
  ['zkpay_usdt', 'at10n3k2s3hfse4m6jesh4r8j6fg2jgd8gl8kn7qah4qhpgkn5zjuys0c2kge'],
  ['zkpay_eurc', 'at1p4yjhwprn5knjtc30s6dnt2wxlxu6pj7dv0mnewmt73p0ycfdu8smc7ldv'],
  ['zkpay_pyusd', 'at1zcptzgr72qn636endda2xdgapnnv88gp8vgrvckj6jlkj539vgxq8fv3s4']
];

export default function Dashboard() {
  const { connected, executeTransaction, transactionStatus } = useWallet();
  const [payer, setPayer] = useState('');
  const [amount, setAmount] = useState('100');
  const [dueAt, setDueAt] = useState('2000000000');

  const [proofVerifier, setProofVerifier] = useState('');
  const [proofCode, setProofCode] = useState('123456');

  const [payrollRaw, setPayrollRaw] = useState('');
  const [state, setState] = useState({ loading: false, tempTx: '', finalTx: '', status: '', error: '' });

  const nowU32 = useMemo(() => `${Math.floor(Date.now() / 1000)}u32`, []);

  async function runTx(options) {
    try {
      setState({ loading: true, tempTx: '', finalTx: '', status: 'Submitting...', error: '' });
      const res = await executeTransaction(options);
      const temp = res?.transactionId || '';
      setState((s) => ({ ...s, tempTx: temp, status: 'Pending...' }));
      if (!temp) return;

      let i = 0;
      while (i < 20) {
        const st = await transactionStatus(temp);
        const stName = (st?.status || 'pending').toLowerCase();
        if (stName !== 'pending') {
          setState((s) => ({
            ...s,
            loading: false,
            status: stName,
            finalTx: st?.transactionId || '',
            error: st?.error || ''
          }));
          return;
        }
        await new Promise((r) => setTimeout(r, 1200));
        i += 1;
      }
      setState((s) => ({ ...s, loading: false, status: 'pending-timeout' }));
    } catch (e) {
      setState({ loading: false, tempTx: '', finalTx: '', status: 'failed', error: e?.message || 'Transaction failed' });
    }
  }

  function randomField() {
    return `${Math.floor(Math.random() * 10 ** 9)}field`;
  }

  async function onCreateInvoice() {
    if (!connected) return setState((s) => ({ ...s, error: 'Connect wallet first.' }));
    await runTx({
      program: config.programs.core,
      function: 'create_invoice',
      inputs: [
        randomField(),
        'aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc',
        payer,
        `${amount}u64`,
        `${dueAt}u32`,
        nowU32
      ],
      fee: 300000,
      privateFee: false
    });
  }

  async function onIssueProof() {
    if (!connected) return setState((s) => ({ ...s, error: 'Connect wallet first.' }));
    await runTx({
      program: config.programs.core,
      function: 'issue_support_proof',
      inputs: [
        randomField(),
        'aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc',
        proofVerifier,
        `${proofCode}field`,
        nowU32
      ],
      fee: 250000,
      privateFee: false
    });
  }

  async function onRunPayroll10() {
    if (!connected) return setState((s) => ({ ...s, error: 'Connect wallet first.' }));
    const lines = payrollRaw
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 10)
      .map((l) => {
        const [employee, amt] = l.split(',').map((p) => p.trim());
        return `{ employee: ${employee}, amount: ${amt}u64 }`;
      });

    if (lines.length !== 10) {
      setState((s) => ({ ...s, error: 'Provide exactly 10 payroll lines as: address,amount' }));
      return;
    }

    await runTx({
      program: config.programs.core,
      function: 'run_payroll_10',
      inputs: [randomField(), 'aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc', nowU32, ...lines],
      fee: 500000,
      privateFee: false
    });
  }

  return (
    <section className="container section" id="dashboard">
      <h2>Operations Dashboard (Phase 2 Wired)</h2>
      <div className="grid">
        <article className="card">
          <h3>Create Invoice</h3>
          <input placeholder="Payer address (aleo1...)" value={payer} onChange={(e) => setPayer(e.target.value)} />
          <input placeholder="Amount (u64)" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <input placeholder="Due timestamp (u32)" value={dueAt} onChange={(e) => setDueAt(e.target.value)} />
          <button className="btn primary" onClick={onCreateInvoice} disabled={state.loading}>Execute create_invoice</button>
        </article>

        <article className="card">
          <h3>Payroll Batch (10)</h3>
          <textarea
            placeholder="aleo1...,100\naleo1...,120\n... (10 rows)"
            rows="6"
            value={payrollRaw}
            onChange={(e) => setPayrollRaw(e.target.value)}
          />
          <button className="btn primary" onClick={onRunPayroll10} disabled={state.loading}>Execute run_payroll_10</button>
        </article>

        <article className="card">
          <h3>Issue Support Proof</h3>
          <input placeholder="Verifier address (aleo1...)" value={proofVerifier} onChange={(e) => setProofVerifier(e.target.value)} />
          <input placeholder="Proof code (field int)" value={proofCode} onChange={(e) => setProofCode(e.target.value)} />
          <button className="btn primary" onClick={onIssueProof} disabled={state.loading}>Execute issue_support_proof</button>
        </article>
      </div>

      <article className="card" style={{ marginTop: 14 }}>
        <h3>Transaction Status</h3>
        <small>Status: {state.status || 'idle'}</small><br />
        {state.tempTx && <small>Temp TX: {state.tempTx}</small>}<br />
        {state.finalTx && (
          <a href={explorerTxUrl(state.finalTx)} target="_blank" rel="noreferrer">Final TX: {state.finalTx}</a>
        )}
        {state.error && <p style={{ color: '#ff9fb0' }}>{state.error}</p>}
      </article>

      <article className="card" id="contracts" style={{ marginTop: 14 }}>
        <h3>Deployed Contracts</h3>
        {deployed.map(([name, tx]) => (
          <div key={name} className="tx-row">
            <strong>{name}</strong>
            <a href={explorerTxUrl(tx)} target="_blank" rel="noreferrer">{tx}</a>
          </div>
        ))}
      </article>
    </section>
  );
}
