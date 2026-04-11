program zkpay_eurc.aleo {
    @noupgrade
    constructor() {}

    record EurcReceipt {
        owner: address,
        ref_id: field,
        merchant: address,
        payer: address,
        amount: u128,
        paid_at: u32,
    }

    fn settle_eurc(
        public ref_id: field,
        public merchant: address,
        public payer: address,
        public amount: u128,
        public paid_at: u32,
    ) -> EurcReceipt {
        assert(amount > 0u128);
        return EurcReceipt { owner: payer, ref_id, merchant, payer, amount, paid_at };
    }
}
