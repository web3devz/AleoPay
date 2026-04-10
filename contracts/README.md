# AleoPay Contracts

Smart contracts for **AleoPay** (private invoice + payroll rails), written in Leo and deployed on Aleo testnet.

---

## 1) Contract Architecture

AleoPay is split into modular programs so each token rail and verification flow is independently deployable:

- **Core flow:** `zkpay_core_v2.aleo`
- **Token-specific settlement:**
  - `zkpay_credits.aleo`
  - `zkpay_usdcx.aleo`
  - `zkpay_usad.aleo`
- **Verifier/attestation:** `zkpay_verifier.aleo`

This separation keeps program complexity lower, avoids monolith risk, and makes upgrades easier in later waves.

---

## 2) Deployed Programs (Testnet)

| Program | Purpose | Deploy TX |
|---|---|---|
| `zkpay_core_v2.aleo` | Core invoice/payroll receipt + support proof primitives | `at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv` |
| `zkpay_credits.aleo` | Credits settlement receipt contract | `at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904` |
| `zkpay_usdcx.aleo` | USDCx settlement receipt contract | `at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t` |
| `zkpay_usad.aleo` | USAD settlement receipt contract | `at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us` |
| `zkpay_verifier.aleo` | Verifier ticket / support proof primitive | `at1s9smz3ucy6l94czsukueypv8yl3tpxxzfu4cusw69aeg3cjl4yqsrtpntl` |

> Network: **testnet**

---

## 3) Program Details

### A) `zkpay_core_v2.aleo`

**Records**
- `InvoiceReceipt { owner, invoice_id, merchant, payer, amount, paid_at }`
- `PayrollReceipt { owner, payroll_id, employer, gross_amount, paid_at }`
- `SupportProof { owner, reference_id, issuer, proof_code, issued_at }`

**Functions**
- `settle_invoice(invoice_id, merchant, payer, amount, paid_at) -> InvoiceReceipt`
- `run_payroll_3(payroll_id, employer, paid_at, employee_1, amount_1, employee_2, amount_2, employee_3, amount_3) -> (PayrollReceipt, PayrollReceipt, PayrollReceipt)`
- `issue_support_proof(reference_id, issuer, verifier, proof_code, issued_at) -> SupportProof`

---

### B) `zkpay_credits.aleo`

**Record**
- `CreditsReceipt { owner, ref_id, merchant, payer, amount, paid_at }`

**Function**
- `settle_credits(ref_id, merchant, payer, amount, paid_at) -> CreditsReceipt`

---

### C) `zkpay_usdcx.aleo`

**Record**
- `UsdcxReceipt { owner, ref_id, merchant, payer, amount, paid_at }`

**Function**
- `settle_usdcx(ref_id, merchant, payer, amount, paid_at) -> UsdcxReceipt`

---

### D) `zkpay_usad.aleo`

**Record**
- `UsadReceipt { owner, ref_id, merchant, payer, amount, paid_at }`

**Function**
- `settle_usad(ref_id, merchant, payer, amount, paid_at) -> UsadReceipt`

---

### E) `zkpay_verifier.aleo`

**Record**
- `VerifyTicket { owner, reference_id, issuer, proof_code, issued_at }`

**Function**
- `issue_verify_ticket(reference_id, issuer, verifier, proof_code, issued_at) -> VerifyTicket`

---

## 4) Build Instructions

From each contract directory:

```bash
~/.local/bin/leo build
```

Build outputs are generated in:

- `build/main.aleo`
- `build/abi.json`
- `build/program.json`

---

## 5) Deploy Instructions (Template)

```bash
export PRIVATE_KEY="<YOUR_PRIVATE_KEY>"

~/.local/bin/leo deploy \
  --broadcast \
  --yes \
  --network testnet \
  --endpoint https://api.explorer.provable.com/v1
```

---

## 6) Cost Snapshot (Observed During Deploy)

Approximate deployment fees observed:

- `zkpay_core_v2`: ~6.88 credits
- `zkpay_credits`: ~2.95 credits
- `zkpay_usdcx`: ~2.94 credits
- `zkpay_usad`: ~2.94 credits
- `zkpay_verifier`: ~2.92 credits

> Exact costs vary by network conditions and consensus version.

---

## 7) Privacy / Public Surface (Current MVP)

### Private (record-based)
- Invoice, payroll, support, and verification receipts are emitted as records.

### Public
- Function arguments are currently public in this MVP implementation.
- No mapping-based state machine yet (planned next iteration).

---

## 8) Known Constraints / Next Iteration Plan

1. Add full on-chain state transitions (draft/open/paid/cancelled invoice lifecycle)
2. Add replay/nullifier guards in mapped state
3. Extend payroll batching beyond fixed-3 helper
4. Integrate direct CPI/token transfer flow (not only receipt issuance)
5. Add contract tests for negative paths and edge constraints

---

## 9) Note on Program Rename

`zkpay_core.aleo` was not deployable because the namespace already existed on testnet with different bytecode.
We renamed and deployed as **`zkpay_core_v2.aleo`**.

---

## 10) Security Note

If a private key was ever shared in chat/dev logs during test deployment, rotate it immediately before production/mainnet operations.
