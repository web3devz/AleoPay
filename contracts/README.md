# AleoPay Contracts

Smart contracts for **AleoPay** (Private Invoicing & Payroll on Aleo).

## Programs in this repo

### Core
- `zkpay_core_v2.aleo`
  - `create_invoice(...) -> InvoiceIntent`
  - `pay_invoice(...) -> InvoiceReceipt`
  - `settle_invoice(...) -> InvoiceReceipt` (compat helper)
  - `run_payroll_3(...) -> (PayrollReceipt, PayrollReceipt, PayrollReceipt)`
  - `run_payroll_10(...) -> 10 PayrollReceipt outputs`
  - `issue_support_proof(...) -> SupportProof`

### Settlement rails
- `zkpay_credits.aleo` → `settle_credits(...) -> CreditsReceipt`
- `zkpay_usdcx.aleo` → `settle_usdcx(...) -> UsdcxReceipt`
- `zkpay_usad.aleo` → `settle_usad(...) -> UsadReceipt`

### Verifier
- `zkpay_verifier.aleo` → `issue_verify_ticket(...) -> VerifyTicket`

### Extra rails (compiled, optional deploy)
- `zkpay_usdt.aleo` → `settle_usdt(...) -> UsdtReceipt`
- `zkpay_eurc.aleo` → `settle_eurc(...) -> EurcReceipt`
- `zkpay_pyusd.aleo` → `settle_pyusd(...) -> PyusdReceipt`

---

## Testnet deployment status

### Deployed ✅
- `zkpay_core_v2.aleo`  
  TX: `at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv`
- `zkpay_credits.aleo`  
  TX: `at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904`
- `zkpay_usdcx.aleo`  
  TX: `at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t`
- `zkpay_usad.aleo`  
  TX: `at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us`
- `zkpay_verifier.aleo`  
  TX: `at1s9smz3ucy6l94czsukueypv8yl3tpxxzfu4cusw69aeg3cjl4yqsrtpntl`

### Not deployed yet
- `zkpay_usdt.aleo`
- `zkpay_eurc.aleo`
- `zkpay_pyusd.aleo`

---

## Build

Run from each program folder:

```bash
leo build
```

Outputs:
- `build/main.aleo`
- `build/abi.json`
- `build/program.json`

---

## Deploy (template)

```bash
export PRIVATE_KEY="<your_private_key>"
leo deploy --broadcast --yes --network testnet --endpoint https://api.explorer.provable.com/v1
```

---

## Privacy note (current MVP)

- Receipt/proof objects are modeled as **records**.
- Function inputs are currently mostly **public arguments** in this MVP.
- Next iteration should add stronger on-chain privacy/state constraints (nullifiers/mappings and stricter lifecycle checks).
