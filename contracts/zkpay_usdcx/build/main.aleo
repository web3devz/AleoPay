program zkpay_usdcx.aleo;

record UsdcxReceipt:
    owner as address.private;
    ref_id as field.private;
    merchant as address.private;
    payer as address.private;
    amount as u128.private;
    paid_at as u32.private;

function settle_usdcx:
    input r0 as field.public;
    input r1 as address.public;
    input r2 as address.public;
    input r3 as u128.public;
    input r4 as u32.public;
    gt r3 0u128 into r5;
    assert.eq r5 true;
    cast r2 r0 r1 r2 r3 r4 into r6 as UsdcxReceipt.record;
    output r6 as UsdcxReceipt.record;

constructor:
    assert.eq edition 0u16;
