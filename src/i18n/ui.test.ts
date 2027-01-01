import { describe, expect, it } from 'vitest';
import { useTranslations } from './ui';

describe('download links', () => {
  it('name the language of the PDF', () => {
    expect(useTranslations('de')('sample.adr')).toContain('Englisch');
    expect(useTranslations('de')('sample.tdr')).toContain('Englisch');
    expect(useTranslations('de')('afunto.talk')).toContain('Deutsch');
    expect(useTranslations('en')('sample.adr')).toContain('English');
    expect(useTranslations('en')('sample.tdr')).toContain('English');
    expect(useTranslations('en')('afunto.talk')).toContain('German');
  });
});
