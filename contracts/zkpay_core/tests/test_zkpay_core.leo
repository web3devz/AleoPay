// The 'test_zkpay_core' test program.
import zkpay_core.aleo;
program test_zkpay_core.aleo {
    @test
    @should_fail
    fn test_main_fails() {
        let result: u32 = zkpay_core.aleo::main(2u32, 3u32);
        assert_eq(result, 3u32);
    }

    @noupgrade
    constructor() {}
}
