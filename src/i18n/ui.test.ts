import { describe, expect, it } from 'vitest';
import { useTranslations } from './ui';

describe('download links', () => {
  it('name the language of a PDF that differs from the page', () => {
    expect(useTranslations('de')('sample.adr')).toContain('Englisch');
    expect(useTranslations('de')('sample.tdr')).toContain('Englisch');
    expect(useTranslations('en')('afunto.talk')).toContain('German');
  });
});
