/**
 * Formats online user counts cleanly for modern display across all scales:
 * 
 * - < 1,000: exact integer (e.g. 0 -> '0', 30 -> '30', 31 -> '31', 999 -> '999')
 * - 1,000 to < 10,000: 1.0K, 1.1K, 1.2K, 1.3K ... 1.9K, 2.0K, 2.1K ... 9.9K
 * - 10,000 to < 100,000: 10K, 10.1K, 10.2K ... 99.9K
 * - 100,000 to < 1,000,000: 100K, 101K, 102K ... 199K, 200K ... 999K
 * - 1,000,000 to < 100,000,000: 1M, 1.1M, 1.2M ... 9.9M, 10M, 10.1M ... 99.9M
 * - 100,000,000 to < 1,000,000,000: 100M ... 999M
 * - 1,000,000,000+: 1B, 1.1B ... 100B ... 1T+
 * 
 * Operates without artificial ceilings across full JavaScript Number-safe integer range.
 */
export function formatOnlineCount(count: number): string {
  if (!Number.isFinite(count) || count < 0) {
    return '0';
  }

  const rounded = Math.floor(count);

  // < 1,000: Exact integer string (0, 30, 31, 999)
  if (rounded < 1000) {
    return rounded.toString();
  }

  // 1,000 to < 10,000: 1.0K, 1.1K, 1.2K ... 1.9K, 2K, 2.1K ... 9.9K (deterministic flooring)
  if (rounded < 10000) {
    const tenths = Math.floor(rounded / 100);
    const whole = Math.floor(tenths / 10);
    const dec = tenths % 10;
    if (whole === 1 && dec === 0) return '1.0K';
    if (dec === 0) return `${whole}K`;
    return `${whole}.${dec}K`;
  }

  // 10,000 to < 100,000: 10K, 10.1K, 10.2K ... 10.9K ... 99.9K (deterministic flooring)
  if (rounded < 100000) {
    const tenths = Math.floor(rounded / 100);
    const whole = Math.floor(tenths / 10);
    const dec = tenths % 10;
    if (dec === 0) return `${whole}K`;
    return `${whole}.${dec}K`;
  }

  // 100,000 to < 1,000,000: 100K, 101K ... 199K, 200K ... 999K
  if (rounded < 1000000) {
    const kVal = Math.floor(rounded / 1000);
    return `${kVal}K`;
  }

  // 1,000,000 to < 100,000,000: 1M, 1.1M, 1.2M ... 1.9M, 2M ... 9.9M, 10M, 10.1M ... 99.9M (deterministic flooring)
  if (rounded < 100000000) {
    const tenths = Math.floor(rounded / 100000);
    const whole = Math.floor(tenths / 10);
    const dec = tenths % 10;
    if (dec === 0) return `${whole}M`;
    return `${whole}.${dec}M`;
  }

  // 100,000,000 to < 1,000,000,000: 100M ... 999M
  if (rounded < 1000000000) {
    const mVal = Math.floor(rounded / 1000000);
    return `${mVal}M`;
  }

  // 1,000,000,000 to < 100,000,000,000: 1B, 1.1B ... 9.9B, 10B ... 99.9B (deterministic flooring)
  if (rounded < 100000000000) {
    const tenths = Math.floor(rounded / 100000000);
    const whole = Math.floor(tenths / 10);
    const dec = tenths % 10;
    if (dec === 0) return `${whole}B`;
    return `${whole}.${dec}B`;
  }

  // 100,000,000,000 to < 1,000,000,000,000: 100B ... 999B
  if (rounded < 1000000000000) {
    const bVal = Math.floor(rounded / 1000000000);
    return `${bVal}B`;
  }

  // 1,000,000,000,000+: 1T, 1.1T ...
  const tenths = Math.floor(rounded / 100000000000);
  const whole = Math.floor(tenths / 10);
  const dec = tenths % 10;
  if (dec === 0) return `${whole}T`;
  return `${whole}.${dec}T`;
}
