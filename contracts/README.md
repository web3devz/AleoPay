# AleoPay Contracts

This folder contains the Leo smart contracts for AleoPay (private invoice + payroll rails).

## Deployed Programs (Testnet)

| Program | Purpose | Deploy TX |
|---|---|---|
| `zkpay_core_v2.aleo` | Core invoice/payroll receipt + support proof primitives | `at1suspe2crtsy6eg9ml9s2s3c98ggcplk57mf5vwgm2y3wewuamygqc60jxv` |
| `zkpay_credits.aleo` | Credits settlement receipt contract | `at1umphfht9rjc5zrkvj9l232tzvc0apykagx96e49uystah4jexcrsfrn904` |
| `zkpay_usdcx.aleo` | USDCx settlement receipt contract | `at1pqw5raqk7q4xxvnxgxme9z5f6rheg3ssmy5f3kal555xwf8xrgzqrm8l8t` |
| `zkpay_usad.aleo` | USAD settlement receipt contract | `at153852md5v52uwuw82spjflv0geusfjzzw6a2x9z6th55zxh4fgrqlgs2us` |
| `zkpay_verifier.aleo` | Verifier ticket / support proof validation primitive | `at1s9smz3ucy6l94czsukueypv8yl3tpxxzfu4cusw69aeg3cjl4yqsrtpntl` |

## Contract Packages

- `zkpay_core/`
  - Program ID: `zkpay_core_v2.aleo`
  - Functions:
    - `settle_invoice(...)`
    - `run_payroll_3(...)`
    - `issue_support_proof(...)`

- `zkpay_credits/`
  - Program ID: `zkpay_credits.aleo`
  - Function: `settle_credits(...)`

- `zkpay_usdcx/`
  - Program ID: `zkpay_usdcx.aleo`
  - Function: `settle_usdcx(...)`

- `zkpay_usad/`
  - Program ID: `zkpay_usad.aleo`
  - Function: `settle_usad(...)`

- `zkpay_verifier/`
  - Program ID: `zkpay_verifier.aleo`
  - Function: `issue_verify_ticket(...)`

## Build

From each contract directory:

```bash
~/.local/bin/leo build
```

## Notes

- `zkpay_core.aleo` existed previously on testnet with different contents, so we renamed and deployed `zkpay_core_v2.aleo`.
- These are MVP contracts intended to support judge-testable end-to-end flows for the AleoPay submission.
