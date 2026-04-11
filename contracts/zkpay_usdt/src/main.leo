program zkpay_usdt.aleo {
    @noupgrade
    constructor() {}

    record UsdtReceipt {
        owner: address,
        ref_id: field,
        merchant: address,
        payer: address,
        amount: u128,
        paid_at: u32,
    }

    fn settle_usdt(
        public ref_id: field,
        public merchant: address,
        public payer: address,
        public amount: u128,
        public paid_at: u32,
    ) -> UsdtReceipt {
        assert(amount > 0u128);
        return UsdtReceipt { owner: payer, ref_id, merchant, payer, amount, paid_at };
    }
}
