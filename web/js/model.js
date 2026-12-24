function logChoose(n, k) {
  let s = 0;
  for (let i = 1; i <= k; i++) s += Math.log(n - k + i) - Math.log(i);
  return s;
}
export function majorityProb(n, p) {
  const m = Math.floor(n / 2) + 1;
  let total = 0;
  for (let k = m; k <= n; k++) {
    if (p === 0) continue;
    if (p === 1) { total += 1; continue; }
    total += Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }
  return Math.min(1, Math.max(0, total));
}
