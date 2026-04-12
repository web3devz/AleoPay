export const config = {
  network: import.meta.env.VITE_ALEO_NETWORK || 'testnet',
  explorerBase: import.meta.env.VITE_EXPLORER_BASE || 'https://api.provable.com/v2/testnet',
  programs: {
    core: import.meta.env.VITE_PROGRAM_CORE || 'zkpay_core_v2.aleo',
    credits: import.meta.env.VITE_PROGRAM_CREDITS || 'zkpay_credits.aleo',
    usdcx: import.meta.env.VITE_PROGRAM_USDCX || 'zkpay_usdcx.aleo',
    usad: import.meta.env.VITE_PROGRAM_USAD || 'zkpay_usad.aleo'
  }
};
