// The 'test_zkpay_credits' test program.
import zkpay_credits.aleo;
program test_zkpay_credits.aleo {
    @test
    @should_fail
    fn test_main_fails() {
        let result: u32 = zkpay_credits.aleo::main(2u32, 3u32);
        assert_eq(result, 3u32);
    }

    @noupgrade
    constructor() {}
}
