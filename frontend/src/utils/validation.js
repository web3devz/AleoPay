export function isAleoAddress(v) {
  return /^aleo1[0-9a-z]{58,}$/.test((v || '').trim());
}

export function isPositiveInt(v) {
  return /^\d+$/.test(String(v || '').trim()) && Number(v) > 0;
}

export function isFieldInt(v) {
  return /^\d+$/.test(String(v || '').trim());
}

export function parsePayrollLines(raw) {
  const lines = (raw || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)
    .map((l) => {
      const [employee, amount] = l.split(',').map((p) => (p || '').trim());
      return { employee, amount };
    });
  return lines;
}
