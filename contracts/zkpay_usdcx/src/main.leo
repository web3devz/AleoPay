program zkpay_usdcx.aleo {
    @noupgrade
    constructor() {}

    record UsdcxReceipt {
        owner: address,
        ref_id: field,
        merchant: address,
        payer: address,
        amount: u128,
        paid_at: u32,
    }

    fn settle_usdcx(
        public ref_id: field,
        public merchant: address,
        public payer: address,
        public amount: u128,
        public paid_at: u32,
    ) -> UsdcxReceipt {
        assert(amount > 0u128);
        return UsdcxReceipt { owner: payer, ref_id, merchant, payer, amount, paid_at };
    }
}
