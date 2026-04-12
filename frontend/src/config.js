const env = import.meta.env;

function isHttpUrl(v) {
  try {
    const u = new URL(v);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export const config = {
  network: (env.VITE_ALEO_NETWORK || 'testnet').toLowerCase(),
  explorerBase: env.VITE_EXPLORER_BASE || 'https://api.provable.com/v2/testnet',
  programs: {
    core: env.VITE_PROGRAM_CORE || 'zkpay_core_v2.aleo',
    credits: env.VITE_PROGRAM_CREDITS || 'zkpay_credits.aleo',
    usdcx: env.VITE_PROGRAM_USDCX || 'zkpay_usdcx.aleo',
    usad: env.VITE_PROGRAM_USAD || 'zkpay_usad.aleo'
  }
};

export const configIssues = [];

if (!['testnet', 'mainnet', 'canary'].includes(config.network)) {
  configIssues.push(`Unsupported VITE_ALEO_NETWORK: ${config.network}`);
}
if (!isHttpUrl(config.explorerBase)) {
  configIssues.push('VITE_EXPLORER_BASE must be a valid http(s) URL');
}
if (!config.programs.core.endsWith('.aleo')) {
  configIssues.push('VITE_PROGRAM_CORE must be a valid Aleo program id');
}
