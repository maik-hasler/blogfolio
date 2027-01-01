import { describe, expect, it } from 'vitest';
import { position, zeroErrorBound } from './chart-scale';

describe('position', () => {
  it('places values on a linear axis', () => {
    expect(position(25, { min: 0, max: 100 })).toBe(0.25);
  });
  it('supports a reversed axis', () => {
    expect(position(45, { min: 45, max: 14 })).toBeCloseTo(0);
    expect(position(14, { min: 45, max: 14 })).toBe(1);
  });
  it('spaces ratios evenly on a log axis', () => {
    expect(position(100, { min: 10, max: 1000, log: true })).toBeCloseTo(0.5);
  });
  it('rejects axes it cannot draw', () => {
    expect(() => position(1, { min: 2, max: 2 })).toThrow(RangeError);
    expect(() => position(0, { min: 1, max: 10, log: true })).toThrow(RangeError);
  });
});

describe('zeroErrorBound', () => {
  it.each([[59, 0.05], [299, 0.01], [598, 0.005], [2995, 0.001]])('%i clean cards are the fewest that push the bound below %f', (n, limit) => {
    expect(zeroErrorBound(n)).toBeLessThan(limit);
    expect(zeroErrorBound(n - 1)).toBeGreaterThanOrEqual(limit);
  });
  it('rejects an empty or fractional sample', () => {
    expect(() => zeroErrorBound(0)).toThrow(RangeError);
    expect(() => zeroErrorBound(1.5)).toThrow(RangeError);
  });
});
