import React from 'react';
const keyTxs = [
  'at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv',
  'at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904',
  'at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t',
  'at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us',
  'at1s9smz3ucy6l94czsukueypv8yl3tpxxzfu4cusw69aeg3cjl4yqsrtpntl'
];

export default function JudgeModePanel() {
  function openAll() {
    keyTxs.forEach((tx) => {
      window.open(`https://explorer.provable.com/transaction/${tx}`, '_blank', 'noopener,noreferrer');
    });
  }

  return (
    <article className="card" style={{ marginTop: 14 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3>Judge Mode</h3>
        <button className="btn" onClick={openAll}>Open Key TX Links</button>
      </div>
      <ol className="demo-steps">
        <li>Connect Shield wallet (testnet)</li>
        <li>Create invoice with valid payer + amount</li>
        <li>Run payroll batch with 10 recipients</li>
        <li>Issue support proof to verifier address</li>
        <li>Show accepted transactions in history + explorer</li>
        <li>Export submission evidence JSON</li>
      </ol>
      <small>Tip: present this panel fullscreen during demo.</small>
    </article>
  );
}
