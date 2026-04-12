import { useState } from 'react';
import { useWallet } from '@provablehq/aleo-wallet-adaptor-react';
import { explorerTxUrl } from '../services/explorer';
import { config } from '../config';
import Toast from './Toast';
import { isAleoAddress, isFieldInt, isPositiveInt, parsePayrollLines } from '../utils/validation';

const deployed = [
  ['zkpay_core_v2', 'at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv'],
  ['zkpay_credits', 'at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904'],
  ['zkpay_usdcx', 'at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t'],
  ['zkpay_usad', 'at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us'],
  ['zkpay_usdt', 'at10n3k2s3hfse4m6jesh4r8j6fg2jgd8gl8kn7qah4qhpgkn5zjuys0c2kge'],
  ['zkpay_eurc', 'at1p4yjhwprn5knjtc30s6dnt2wxlxu6pj7dv0mnewmt73p0ycfdu8smc7ldv'],
  ['zkpay_pyusd', 'at1zcptzgr72qn636endda2xdgapnnv88gp8vgrvckj6jlkj539vgxq8fv3s4']
];

const railMap = {
  credits: { program: 'zkpay_credits.aleo', fn: 'settle_credits', suffix: 'u64' },
  usdcx: { program: 'zkpay_usdcx.aleo', fn: 'settle_usdcx', suffix: 'u128' },
  usad: { program: 'zkpay_usad.aleo', fn: 'settle_usad', suffix: 'u128' },
  usdt: { program: 'zkpay_usdt.aleo', fn: 'settle_usdt', suffix: 'u128' },
  eurc: { program: 'zkpay_eurc.aleo', fn: 'settle_eurc', suffix: 'u128' },
  pyusd: { program: 'zkpay_pyusd.aleo', fn: 'settle_pyusd', suffix: 'u128' }
};

export default function Dashboard() {
  const { connected, address, executeTransaction, transactionStatus } = useWallet();
  const merchant = address || 'aleo1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq3ljyzc';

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

  function nowU32() { return `${Math.floor(Date.now() / 1000)}u32`; }
  function randomField() { return `${Math.floor(Math.random() * 10 ** 9)}field`; }
  function setError(msg) { setState((s) => ({ ...s, error: msg })); setToast({ type: 'error', message: msg }); }
  function setSuccess(msg) { setToast({ type: 'success', message: msg }); }

  function validateFee(v) {
    return isPositiveInt(v);
  }

  function validateConnected() {
    if (!connected) {
      setError('Connect wallet first.');
      return false;
    }
    return true;
  }

  async function runTx(options) {
    try {
      setState({ loading: true, tempTx: '', finalTx: '', status: 'Submitting...', error: '' });
      setToast({ type: 'info', message: 'Submitting transaction...' });
      const res = await executeTransaction(options);
      const temp = res?.transactionId || '';
      setState((s) => ({ ...s, tempTx: temp, status: 'Pending...' }));
      if (!temp) {
        setState((s) => ({ ...s, loading: false, status: 'submitted' }));
        return;
      }

      for (let i = 0; i < 20; i += 1) {
        const st = await transactionStatus(temp);
        const stName = (st?.status || 'pending').toLowerCase();
        if (stName !== 'pending') {
          const finalTx = st?.transactionId || '';
          setState((s) => ({ ...s, loading: false, status: stName, finalTx, error: st?.error || '' }));
          if (stName === 'accepted') setSuccess('Transaction accepted ✅');
          else setError(st?.error || `Transaction ${stName}`);
          return;
        }
        await new Promise((r) => setTimeout(r, 1200));
      }
      setState((s) => ({ ...s, loading: false, status: 'pending-timeout' }));
      setToast({ type: 'info', message: 'Still pending. Check again in explorer.' });
    } catch (e) {
      setState({ loading: false, tempTx: '', finalTx: '', status: 'failed', error: e?.message || 'Transaction failed' });
      setError(e?.message || 'Transaction failed');
    }
  }

  async function onCreateInvoice() {
    if (!validateConnected()) return;
    if (!isAleoAddress(payer)) return setError('Invalid payer address');
    if (!isPositiveInt(amount) || !isPositiveInt(dueAt)) return setError('Amount and due time must be positive integers');
    if (!validateFee(feeCreate)) return setError('Invalid create fee');

    await runTx({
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
    if (!validateFee(feeProof)) return setError('Invalid proof fee');

    await runTx({
      program: config.programs.core,
      function: 'issue_support_proof',
      inputs: [randomField(), merchant, proofVerifier, `${proofCode}field`, nowU32()],
      fee: Number(feeProof),
      privateFee
    });
  }

  async function onRunPayroll10() {
    if (!validateConnected()) return;
    if (!validateFee(feePayroll)) return setError('Invalid payroll fee');

    const lines = parsePayrollLines(payrollRaw);
    if (lines.length !== 10) return setError('Provide exactly 10 payroll lines as: address,amount');
    if (lines.some((x) => !isAleoAddress(x.employee) || !isPositiveInt(x.amount))) {
      return setError('Each payroll line must be valid: aleo1...,amount');
    }

    await runTx({
      program: config.programs.core,
      function: 'run_payroll_10',
      inputs: [
        randomField(),
        merchant,
        nowU32(),
        ...lines.map((x) => `{ employee: ${x.employee}, amount: ${x.amount}u64 }`)
      ],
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
    if (!validateFee(feeRail)) return setError('Invalid rail fee');

    await runTx({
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
      <h2>Operations Dashboard (Phase 3)</h2>

      <div className="grid">
        <article className="card">
          <h3>Create Invoice</h3>
          <input value={merchant} readOnly />
          <input placeholder="Payer address (aleo1...)" value={payer} onChange={(e) => setPayer(e.target.value)} />
          <input placeholder="Amount (u64)" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <input placeholder="Due timestamp (u32)" value={dueAt} onChange={(e) => setDueAt(e.target.value)} />
          <input placeholder="Fee (microcredits)" value={feeCreate} onChange={(e) => setFeeCreate(e.target.value)} />
          <button className="btn primary" onClick={onCreateInvoice} disabled={state.loading}>Execute create_invoice</button>
        </article>

        <article className="card">
          <h3>Payroll Batch (10)</h3>
          <input value={merchant} readOnly />
          <textarea
            placeholder="aleo1...,100\naleo1...,120\n... (10 rows)"
            rows="6"
            value={payrollRaw}
            onChange={(e) => setPayrollRaw(e.target.value)}
          />
          <input placeholder="Fee (microcredits)" value={feePayroll} onChange={(e) => setFeePayroll(e.target.value)} />
          <button className="btn primary" onClick={onRunPayroll10} disabled={state.loading}>Execute run_payroll_10</button>
        </article>

        <article className="card">
          <h3>Issue Support Proof</h3>
          <input value={merchant} readOnly />
          <input placeholder="Verifier address (aleo1...)" value={proofVerifier} onChange={(e) => setProofVerifier(e.target.value)} />
          <input placeholder="Proof code (field int)" value={proofCode} onChange={(e) => setProofCode(e.target.value)} />
          <input placeholder="Fee (microcredits)" value={feeProof} onChange={(e) => setFeeProof(e.target.value)} />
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
          <input value={merchant} readOnly />
          <input placeholder="Payer address" value={railPayer} onChange={(e) => setRailPayer(e.target.value)} />
          <input placeholder={`Amount (${railMap[rail].suffix})`} value={railAmount} onChange={(e) => setRailAmount(e.target.value)} />
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <input style={{ maxWidth: 240 }} placeholder="Fee (microcredits)" value={feeRail} onChange={(e) => setFeeRail(e.target.value)} />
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
