program zkpay_verifier.aleo;

record VerifyTicket:
    owner as address.private;
    reference_id as field.private;
    issuer as address.private;
    proof_code as field.private;
    issued_at as u32.private;

function issue_verify_ticket:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as address.public;
    input r3 as field.public;
    input r4 as u32.public;
    cast r2 r0 r1 r3 r4 into r5 as VerifyTicket.record;
    output r5 as VerifyTicket.record;

constructor:
    assert.eq edition 0u16;
