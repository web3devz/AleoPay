program zkpay_core_v2.aleo;

record InvoiceReceipt:
    owner as address.private;
    invoice_id as field.private;
    merchant as address.private;
    payer as address.private;
    amount as u64.private;
    paid_at as u32.private;

record PayrollReceipt:
    owner as address.private;
    payroll_id as field.private;
    employer as address.private;
    gross_amount as u64.private;
    paid_at as u32.private;

record SupportProof:
    owner as address.private;
    reference_id as field.private;
    issuer as address.private;
    proof_code as field.private;
    issued_at as u32.private;

function settle_invoice:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as address.public;
    input r3 as u64.public;
    input r4 as u32.public;
    gt r3 0u64 into r5;
    assert.eq r5 true;
    cast r2 r0 r1 r2 r3 r4 into r6 as InvoiceReceipt.record;
    output r6 as InvoiceReceipt.record;

function run_payroll_3:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as u32.public;
    input r3 as address.public;
    input r4 as u64.public;
    input r5 as address.public;
    input r6 as u64.public;
    input r7 as address.public;
    input r8 as u64.public;
    gt r4 0u64 into r9;
    assert.eq r9 true;
    gt r6 0u64 into r10;
    assert.eq r10 true;
    gt r8 0u64 into r11;
    assert.eq r11 true;
    cast r3 r0 r1 r4 r2 into r12 as PayrollReceipt.record;
    cast r5 r0 r1 r6 r2 into r13 as PayrollReceipt.record;
    cast r7 r0 r1 r8 r2 into r14 as PayrollReceipt.record;
    output r12 as PayrollReceipt.record;
    output r13 as PayrollReceipt.record;
    output r14 as PayrollReceipt.record;

function issue_support_proof:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as address.public;
    input r3 as field.public;
    input r4 as u32.public;
    cast r2 r0 r1 r3 r4 into r5 as SupportProof.record;
    output r5 as SupportProof.record;

constructor:
    assert.eq edition 0u16;
