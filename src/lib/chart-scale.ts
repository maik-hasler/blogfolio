/** One axis of a chart. `min` may be larger than `max`; the axis then runs backwards. */
export interface Axis {
  min: number;
  max: number;
  /** Equal distances mean equal ratios; needs positive bounds. */
  log?: boolean;
}

/** Where a value sits between the ends of its axis, from 0 (min) to 1 (max). */
export function position(value: number, { min, max, log = false }: Axis): number {
  if (min === max) throw new RangeError('An axis needs two different ends');
  if (!log) return (value - min) / (max - min);
  if (Math.min(value, min, max) <= 0) throw new RangeError('A log axis needs positive values');
  return Math.log(value / min) / Math.log(max / min);
}

/** Highest error rate still plausible (95 %, one-sided) after `n` independent cards without an error: 1 - 0.05^(1/n). */
export function zeroErrorBound(n: number): number {
  if (!Number.isInteger(n) || n < 1) throw new RangeError('n must be a positive integer');
  return 1 - 0.05 ** (1 / n);
}
