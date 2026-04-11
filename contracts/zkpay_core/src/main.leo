program zkpay_core_v2.aleo {
    @noupgrade
    constructor() {}

    // Private invoice draft minted by merchant to payer.
    record InvoiceIntent {
        owner: address,
        invoice_id: field,
        merchant: address,
        payer: address,
        amount: u64,
        due_at: u32,
        created_at: u32,
    }

    // Private receipt minted to a payer after an invoice payment is executed.
    record InvoiceReceipt {
        owner: address,
        invoice_id: field,
        merchant: address,
        payer: address,
        amount: u64,
        paid_at: u32,
    }

    // Input row for payroll recipients.
    struct PayrollLine {
        employee: address,
        amount: u64,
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

    // Merchant creates an invoice intent addressed to a payer.
    fn create_invoice(
        public invoice_id: field,
        public merchant: address,
        public payer: address,
        public amount: u64,
        public due_at: u32,
        public created_at: u32,
    ) -> InvoiceIntent {
        assert(amount > 0u64);

        let invoice: InvoiceIntent = InvoiceIntent {
            owner: payer,
            invoice_id,
            merchant,
            payer,
            amount,
            due_at,
            created_at,
        };

        return invoice;
    }

    // Payer settles a private invoice intent and receives a private receipt.
    fn pay_invoice(
        invoice: InvoiceIntent,
        public paid_at: u32,
    ) -> InvoiceReceipt {
        assert(paid_at <= invoice.due_at);

        let receipt: InvoiceReceipt = InvoiceReceipt {
            owner: invoice.payer,
            invoice_id: invoice.invoice_id,
            merchant: invoice.merchant,
            payer: invoice.payer,
            amount: invoice.amount,
            paid_at,
        };

        return receipt;
    }

    // Backward-compatible settlement helper.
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

    // Payroll utility for exactly 3 recipients (quick MVP batch).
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

    // Payroll utility for 10 recipients (hackathon requirement baseline).
    fn run_payroll_10(
        public payroll_id: field,
        public employer: address,
        public paid_at: u32,
        public line_1: PayrollLine,
        public line_2: PayrollLine,
        public line_3: PayrollLine,
        public line_4: PayrollLine,
        public line_5: PayrollLine,
        public line_6: PayrollLine,
        public line_7: PayrollLine,
        public line_8: PayrollLine,
        public line_9: PayrollLine,
        public line_10: PayrollLine,
    ) -> (
        PayrollReceipt, PayrollReceipt, PayrollReceipt, PayrollReceipt, PayrollReceipt,
        PayrollReceipt, PayrollReceipt, PayrollReceipt, PayrollReceipt, PayrollReceipt
    ) {
        assert(line_1.amount > 0u64); assert(line_2.amount > 0u64); assert(line_3.amount > 0u64); assert(line_4.amount > 0u64); assert(line_5.amount > 0u64);
        assert(line_6.amount > 0u64); assert(line_7.amount > 0u64); assert(line_8.amount > 0u64); assert(line_9.amount > 0u64); assert(line_10.amount > 0u64);

        let r1: PayrollReceipt = PayrollReceipt { owner: line_1.employee, payroll_id, employer, gross_amount: line_1.amount, paid_at };
        let r2: PayrollReceipt = PayrollReceipt { owner: line_2.employee, payroll_id, employer, gross_amount: line_2.amount, paid_at };
        let r3: PayrollReceipt = PayrollReceipt { owner: line_3.employee, payroll_id, employer, gross_amount: line_3.amount, paid_at };
        let r4: PayrollReceipt = PayrollReceipt { owner: line_4.employee, payroll_id, employer, gross_amount: line_4.amount, paid_at };
        let r5: PayrollReceipt = PayrollReceipt { owner: line_5.employee, payroll_id, employer, gross_amount: line_5.amount, paid_at };
        let r6: PayrollReceipt = PayrollReceipt { owner: line_6.employee, payroll_id, employer, gross_amount: line_6.amount, paid_at };
        let r7: PayrollReceipt = PayrollReceipt { owner: line_7.employee, payroll_id, employer, gross_amount: line_7.amount, paid_at };
        let r8: PayrollReceipt = PayrollReceipt { owner: line_8.employee, payroll_id, employer, gross_amount: line_8.amount, paid_at };
        let r9: PayrollReceipt = PayrollReceipt { owner: line_9.employee, payroll_id, employer, gross_amount: line_9.amount, paid_at };
        let r10: PayrollReceipt = PayrollReceipt { owner: line_10.employee, payroll_id, employer, gross_amount: line_10.amount, paid_at };

        return (r1, r2, r3, r4, r5, r6, r7, r8, r9, r10);
    }

    // Issue a verifier-bound support proof from an invoice/payroll reference.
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
