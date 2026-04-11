program zkpay_pyusd.aleo {
    @noupgrade
    constructor() {}

    record PyusdReceipt {
        owner: address,
        ref_id: field,
        merchant: address,
        payer: address,
        amount: u128,
        paid_at: u32,
    }

    fn settle_pyusd(
        public ref_id: field,
        public merchant: address,
        public payer: address,
        public amount: u128,
        public paid_at: u32,
    ) -> PyusdReceipt {
        assert(amount > 0u128);
        return PyusdReceipt { owner: payer, ref_id, merchant, payer, amount, paid_at };
    }
}
