// The 'test_zkpay_usdcx' test program.
import zkpay_usdcx.aleo;
program test_zkpay_usdcx.aleo {
    @test
    @should_fail
    fn test_main_fails() {
        let result: u32 = zkpay_usdcx.aleo::main(2u32, 3u32);
        assert_eq(result, 3u32);
    }

    @noupgrade
    constructor() {}
}
