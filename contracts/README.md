# AleoPay Contracts

Smart contracts for **AleoPay** — *Private Invoicing & Payroll on Aleo*.

This folder contains all Leo programs for core invoice/payroll logic, token settlement rails, and verifier proof tickets.

---

## 1) Contract Architecture

AleoPay is intentionally split into multiple programs:

- **Core business logic**
  - `zkpay_core_v2.aleo`
- **Token-specific settlement rails**
  - `zkpay_credits.aleo`
  - `zkpay_usdcx.aleo`
  - `zkpay_usad.aleo`
- **Verifier support**
  - `zkpay_verifier.aleo`
- **Optional extra rails (compiled)**
  - `zkpay_usdt.aleo`
  - `zkpay_eurc.aleo`
  - `zkpay_pyusd.aleo`

Why modular?
- easier upgrades per rail
- smaller audit surface per program
- less risk of monolithic breakage

---

## 2) Program Details

## `zkpay_core_v2.aleo`

### Records
- `InvoiceIntent`
- `InvoiceReceipt`
- `PayrollReceipt`
- `SupportProof`

### Functions
- `create_invoice(...) -> InvoiceIntent`
- `pay_invoice(...) -> InvoiceReceipt`
- `settle_invoice(...) -> InvoiceReceipt` *(compat helper)*
- `run_payroll_3(...) -> (PayrollReceipt, PayrollReceipt, PayrollReceipt)`
- `run_payroll_10(...) -> 10 PayrollReceipt outputs`
- `issue_support_proof(...) -> SupportProof`

---

## `zkpay_credits.aleo`
- `settle_credits(...) -> CreditsReceipt`

## `zkpay_usdcx.aleo`
- `settle_usdcx(...) -> UsdcxReceipt`

## `zkpay_usad.aleo`
- `settle_usad(...) -> UsadReceipt`

## `zkpay_verifier.aleo`
- `issue_verify_ticket(...) -> VerifyTicket`

---

## Optional rails (compiled)
- `zkpay_usdt.aleo` → `settle_usdt(...) -> UsdtReceipt`
- `zkpay_eurc.aleo` → `settle_eurc(...) -> EurcReceipt`
- `zkpay_pyusd.aleo` → `settle_pyusd(...) -> PyusdReceipt`

---

## 3) Testnet Deployment Status

## Deployed ✅

| Program | TX ID |
|---|---|
| `zkpay_core_v2.aleo` | `at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv` |
| `zkpay_credits.aleo` | `at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904` |
| `zkpay_usdcx.aleo` | `at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t` |
| `zkpay_usad.aleo` | `at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us` |
| `zkpay_verifier.aleo` | `at1s9smz3ucy6l94czsukueypv8yl3tpxxzfu4cusw69aeg3cjl4yqsrtpntl` |

## Newly Deployed ✅

| Program | TX ID |
|---|---|
| `zkpay_usdt.aleo` | `at10n3k2s3hfse4m6jesh4r8j6fg2jgd8gl8kn7qah4qhpgkn5zjuys0c2kge` |
| `zkpay_eurc.aleo` | `at1p4yjhwprn5knjtc30s6dnt2wxlxu6pj7dv0mnewmt73p0ycfdu8smc7ldv` |
| `zkpay_pyusd.aleo` | `at1zcptzgr72qn636endda2xdgapnnv88gp8vgrvckj6jlkj539vgxq8fv3s4` |

---

## 4) Build & Verify

### Prerequisite
- Leo CLI `4.x`

### Build one contract
```bash
cd contracts/zkpay_core
leo build
```

### Build all contracts
```bash
cd contracts
for d in zkpay_core zkpay_credits zkpay_usdcx zkpay_usad zkpay_verifier zkpay_usdt zkpay_eurc zkpay_pyusd; do
  echo "=== $d ==="
  (cd "$d" && leo build)
done
```

Generated artifacts:
- `build/main.aleo`
- `build/abi.json`
- `build/program.json`

---

## 5) Deploy (Template)

```bash
export PRIVATE_KEY="<your_private_key>"
cd contracts/zkpay_core
leo deploy --broadcast --yes --network testnet --endpoint https://api.explorer.provable.com/v1
```

> Repeat from each program folder for multi-contract deployment.

---

## 6) Recommended Deployment Order

1. `zkpay_core_v2`
2. `zkpay_credits`
3. `zkpay_usdcx`
4. `zkpay_usad`
5. `zkpay_verifier`
6. Optional rails: `usdt`, `eurc`, `pyusd`

---

## 7) Privacy Surface (Current MVP)

| Category | Status |
|---|---|
| Receipts/proofs | Modeled as **records** |
| Core inputs | Mostly **public arguments** in MVP |
| Lifecycle constraints | Basic checks included (e.g. amount > 0, due checks in pay flow) |
| Advanced anti-replay/nullifier state | Planned next iteration |

---

## 8) Known Limits / Next Iteration

- Add mapping-backed invoice state machine (draft/open/paid/cancelled)
- Add explicit nullifier/replay protections in state
- Add stronger negative-path tests (expired invoice, duplicate settlement)
- Expand payroll batching patterns and token transfer wiring
- Tighten privacy boundary by reducing exposed public args where possible

---

## 9) Security Notes

- Never commit private keys or secrets to git.
- If a key was ever shared in chat/logs, rotate immediately.
- Keep remote URL credential-free (`https://github.com/...`) after pushing.
