# AleoPay

**Private Invoicing & Payroll on Aleo**

AleoPay is a startup-grade privacy finance app with:
- Leo smart contracts for invoice/payroll/proof flows
- Multi-token settlement rails
- React frontend with wallet integration, tx tracking, and submission evidence tooling

---

## What’s in this repo

```text
AleoPay/
├── contracts/      # Leo programs (core + rails + verifier)
└── frontend/       # React + Vite app (wallet, dashboard, tx evidence)
```

---

## Contracts (Leo)

Core + rails included:
- `zkpay_core_v2.aleo`
- `zkpay_credits.aleo`
- `zkpay_usdcx.aleo`
- `zkpay_usad.aleo`
- `zkpay_verifier.aleo`
- `zkpay_usdt.aleo`
- `zkpay_eurc.aleo`
- `zkpay_pyusd.aleo`

Detailed contract docs + deployment tx IDs are in:
- [`contracts/README.md`](./contracts/README.md)

---

## Frontend (React)

The frontend includes:
- Shield wallet connect (Aleo wallet adapter)
- Invoice creation flow
- Payroll batch flow (`run_payroll_10`)
- Support proof issuance flow
- Token rails settlement tabs
- Tx lifecycle tracking (submitted/pending/accepted/failed)
- Local tx history + filters + JSON export
- Judge mode + submission evidence panel + QA gate

---

## Quick start

### 1) Frontend

```bash
cd frontend
npm install
npm run dev
```

Build:
```bash
npm run build
```

### 2) Contracts

From each contract folder:
```bash
leo build
```

---

## Environment (frontend)

Copy and edit:

```bash
cp frontend/.env.example frontend/.env
```

Current vars:
- `VITE_ALEO_NETWORK`
- `VITE_EXPLORER_BASE`
- `VITE_PROGRAM_CORE`
- `VITE_PROGRAM_CREDITS`
- `VITE_PROGRAM_USDCX`
- `VITE_PROGRAM_USAD`

---

## Deployment evidence

All deployed contract transaction IDs are documented in:
- [`contracts/README.md`](./contracts/README.md)

The frontend can also generate:
- `aleopay-tx-history.json`
- `aleopay-submission-evidence.json`

for hackathon/judge submission packs.

---

## Security notes

- Never commit private keys or PAT tokens.
- Rotate any key/token that was shared in chat or logs.
- Keep remotes credential-free.
