program zkpay_verifier.aleo {
    @noupgrade
    constructor() {}

    record VerifyTicket {
        owner: address,
        reference_id: field,
        issuer: address,
        proof_code: field,
        issued_at: u32,
    }

    fn issue_verify_ticket(
        public reference_id: field,
        public issuer: address,
        public verifier: address,
        public proof_code: field,
        public issued_at: u32,
    ) -> VerifyTicket {
        return VerifyTicket {
            owner: verifier,
            reference_id,
            issuer,
            proof_code,
            issued_at,
        };
    }
}
