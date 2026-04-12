import { explorerTxUrl } from '../services/explorer';

const txs = [
  ['zkpay_core_v2', 'at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv'],
  ['zkpay_credits', 'at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904'],
  ['zkpay_usdcx', 'at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t'],
  ['zkpay_usad', 'at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us'],
  ['zkpay_usdt', 'at10n3k2s3hfse4m6jesh4r8j6fg2jgd8gl8kn7qah4qhpgkn5zjuys0c2kge'],
  ['zkpay_eurc', 'at1p4yjhwprn5knjtc30s6dnt2wxlxu6pj7dv0mnewmt73p0ycfdu8smc7ldv'],
  ['zkpay_pyusd', 'at1zcptzgr72qn636endda2xdgapnnv88gp8vgrvckj6jlkj539vgxq8fv3s4']
];

export default function Dashboard() {
  return (
    <section className="container section" id="dashboard">
      <h2>Operations Dashboard (Phase 2)</h2>
      <div className="grid">
        <article className="card">
          <h3>Create Invoice</h3>
          <input placeholder="Payer address" />
          <input placeholder="Amount (u64)" />
          <input placeholder="Due timestamp (u32)" />
          <button className="btn primary">Execute create_invoice</button>
        </article>

        <article className="card">
          <h3>Payroll Batch</h3>
          <textarea placeholder="employee,address,amount (10 rows)" rows="6" />
          <button className="btn primary">Execute run_payroll_10</button>
        </article>

        <article className="card" id="contracts">
          <h3>Deployed Contracts</h3>
          {txs.map(([name, tx]) => (
            <div key={name} className="tx-row">
              <strong>{name}</strong>
              <a href={explorerTxUrl(tx)} target="_blank" rel="noreferrer">{tx}</a>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
