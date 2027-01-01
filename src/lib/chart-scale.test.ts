import { describe, expect, it } from 'vitest';
import { position } from './chart-scale';

describe('position', () => {
  it('places values on an axis', () => {
    expect(position(25, { min: 0, max: 100 })).toBe(0.25);
  });
  it('supports a reversed axis', () => {
    expect(position(45, { min: 45, max: 14 })).toBeCloseTo(0);
    expect(position(14, { min: 45, max: 14 })).toBe(1);
  });
  it('rejects an axis without length', () => {
    expect(() => position(1, { min: 2, max: 2 })).toThrow(RangeError);
  });
});
