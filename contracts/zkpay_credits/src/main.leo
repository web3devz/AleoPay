program zkpay_credits.aleo {
    @noupgrade
    constructor() {}

    record CreditsReceipt {
        owner: address,
        ref_id: field,
        merchant: address,
        payer: address,
        amount: u64,
        paid_at: u32,
    }

    fn settle_credits(
        public ref_id: field,
        public merchant: address,
        public payer: address,
        public amount: u64,
        public paid_at: u32,
    ) -> CreditsReceipt {
        assert(amount > 0u64);
        return CreditsReceipt { owner: payer, ref_id, merchant, payer, amount, paid_at };
    }
}
