import { describe, expect, it } from 'vitest';
import { codeLabel } from './code-label';

describe('codeLabel', () => {
  it('writes the language the way people do', () => {
    expect(codeLabel('csharp')).toBe('C#');
  });

  it('falls back to the name in the Markdown fence', () => {
    expect(codeLabel('rust')).toBe('rust');
  });

  it('gives plain text no label', () => {
    expect(codeLabel('plaintext')).toBeUndefined();
    expect(codeLabel(undefined)).toBeUndefined();
  });
});
