program zkpay_core_v2.aleo;

record InvoiceIntent:
    owner as address.private;
    invoice_id as field.private;
    merchant as address.private;
    payer as address.private;
    amount as u64.private;
    due_at as u32.private;
    created_at as u32.private;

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

struct PayrollLine:
    employee as address;
    amount as u64;

function create_invoice:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as address.public;
    input r3 as u64.public;
    input r4 as u32.public;
    input r5 as u32.public;
    gt r3 0u64 into r6;
    assert.eq r6 true;
    cast r2 r0 r1 r2 r3 r4 r5 into r7 as InvoiceIntent.record;
    output r7 as InvoiceIntent.record;

function pay_invoice:
    input r0 as InvoiceIntent.record;
    input r1 as u32.public;
    lte r1 r0.due_at into r2;
    assert.eq r2 true;
    cast r0.payer r0.invoice_id r0.merchant r0.payer r0.amount r1 into r3 as InvoiceReceipt.record;
    output r3 as InvoiceReceipt.record;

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

function run_payroll_10:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as u32.public;
    input r3 as PayrollLine.public;
    input r4 as PayrollLine.public;
    input r5 as PayrollLine.public;
    input r6 as PayrollLine.public;
    input r7 as PayrollLine.public;
    input r8 as PayrollLine.public;
    input r9 as PayrollLine.public;
    input r10 as PayrollLine.public;
    input r11 as PayrollLine.public;
    input r12 as PayrollLine.public;
    gt r3.amount 0u64 into r13;
    assert.eq r13 true;
    gt r4.amount 0u64 into r14;
    assert.eq r14 true;
    gt r5.amount 0u64 into r15;
    assert.eq r15 true;
    gt r6.amount 0u64 into r16;
    assert.eq r16 true;
    gt r7.amount 0u64 into r17;
    assert.eq r17 true;
    gt r8.amount 0u64 into r18;
    assert.eq r18 true;
    gt r9.amount 0u64 into r19;
    assert.eq r19 true;
    gt r10.amount 0u64 into r20;
    assert.eq r20 true;
    gt r11.amount 0u64 into r21;
    assert.eq r21 true;
    gt r12.amount 0u64 into r22;
    assert.eq r22 true;
    cast r3.employee r0 r1 r3.amount r2 into r23 as PayrollReceipt.record;
    cast r4.employee r0 r1 r4.amount r2 into r24 as PayrollReceipt.record;
    cast r5.employee r0 r1 r5.amount r2 into r25 as PayrollReceipt.record;
    cast r6.employee r0 r1 r6.amount r2 into r26 as PayrollReceipt.record;
    cast r7.employee r0 r1 r7.amount r2 into r27 as PayrollReceipt.record;
    cast r8.employee r0 r1 r8.amount r2 into r28 as PayrollReceipt.record;
    cast r9.employee r0 r1 r9.amount r2 into r29 as PayrollReceipt.record;
    cast r10.employee r0 r1 r10.amount r2 into r30 as PayrollReceipt.record;
    cast r11.employee r0 r1 r11.amount r2 into r31 as PayrollReceipt.record;
    cast r12.employee r0 r1 r12.amount r2 into r32 as PayrollReceipt.record;
    output r23 as PayrollReceipt.record;
    output r24 as PayrollReceipt.record;
    output r25 as PayrollReceipt.record;
    output r26 as PayrollReceipt.record;
    output r27 as PayrollReceipt.record;
    output r28 as PayrollReceipt.record;
    output r29 as PayrollReceipt.record;
    output r30 as PayrollReceipt.record;
    output r31 as PayrollReceipt.record;
    output r32 as PayrollReceipt.record;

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
