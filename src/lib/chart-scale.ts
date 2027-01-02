/** One axis of a chart. `min` may be larger than `max`; the axis then runs backwards. */
export interface Axis {
  min: number;
  max: number;
}

/** Where a value sits between the ends of its axis, from 0 (min) to 1 (max). */
export function position(value: number, { min, max }: Axis): number {
  if (min === max) throw new RangeError('An axis needs two different ends');
  return (value - min) / (max - min);
}
