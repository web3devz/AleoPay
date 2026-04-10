// The 'test_zkpay_usad' test program.
import zkpay_usad.aleo;
program test_zkpay_usad.aleo {
    @test
    @should_fail
    fn test_main_fails() {
        let result: u32 = zkpay_usad.aleo::main(2u32, 3u32);
        assert_eq(result, 3u32);
    }

    @noupgrade
    constructor() {}
}
