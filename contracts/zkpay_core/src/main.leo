program zkpay_core_v2.aleo {
    @noupgrade
    constructor() {}

    // Private receipt minted to a payer after an invoice payment is executed off-chain.
    record InvoiceReceipt {
        owner: address,
        invoice_id: field,
        merchant: address,
        payer: address,
        amount: u64,
        paid_at: u32,
    }

    // Private receipt minted to an employee after payroll execution.
    record PayrollReceipt {
        owner: address,
        payroll_id: field,
        employer: address,
        gross_amount: u64,
        paid_at: u32,
    }

    // Selective disclosure token that can be shared with a verifier.
    record SupportProof {
        owner: address,
        reference_id: field,
        issuer: address,
        proof_code: field,
        issued_at: u32,
    }

    // Mint a private invoice receipt for the payer.
    fn settle_invoice(
        public invoice_id: field,
        public merchant: address,
        public payer: address,
        public amount: u64,
        public paid_at: u32,
    ) -> InvoiceReceipt {
        assert(amount > 0u64);

        let receipt: InvoiceReceipt = InvoiceReceipt {
            owner: payer,
            invoice_id,
            merchant,
            payer,
            amount,
            paid_at,
        };

        return receipt;
    }

    // Payroll utility for exactly 3 recipients (MVP batch).
    fn run_payroll_3(
        public payroll_id: field,
        public employer: address,
        public paid_at: u32,
        public employee_1: address,
        public amount_1: u64,
        public employee_2: address,
        public amount_2: u64,
        public employee_3: address,
        public amount_3: u64,
    ) -> (PayrollReceipt, PayrollReceipt, PayrollReceipt) {
        assert(amount_1 > 0u64);
        assert(amount_2 > 0u64);
        assert(amount_3 > 0u64);

        let r1: PayrollReceipt = PayrollReceipt {
            owner: employee_1,
            payroll_id,
            employer,
            gross_amount: amount_1,
            paid_at,
        };

        let r2: PayrollReceipt = PayrollReceipt {
            owner: employee_2,
            payroll_id,
            employer,
            gross_amount: amount_2,
            paid_at,
        };

        let r3: PayrollReceipt = PayrollReceipt {
            owner: employee_3,
            payroll_id,
            employer,
            gross_amount: amount_3,
            paid_at,
        };

        return (r1, r2, r3);
    }

    // Issue a verifier-bound support proof from an invoice reference.
    fn issue_support_proof(
        public reference_id: field,
        public issuer: address,
        public verifier: address,
        public proof_code: field,
        public issued_at: u32,
    ) -> SupportProof {
        let proof: SupportProof = SupportProof {
            owner: verifier,
            reference_id,
            issuer,
            proof_code,
            issued_at,
        };

        return proof;
    }
}
