// The 'test_zkpay_verifier' test program.
import zkpay_verifier.aleo;
program test_zkpay_verifier.aleo {
    @test
    @should_fail
    fn test_main_fails() {
        let result: u32 = zkpay_verifier.aleo::main(2u32, 3u32);
        assert_eq(result, 3u32);
    }

    @noupgrade
    constructor() {}
}
