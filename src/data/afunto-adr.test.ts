import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AFUNTO_ADR, getAdrSummary } from './afunto-adr';
import { useTranslations } from '../i18n/ui';

describe('Afunto ADR', () => {
  const en = getAdrSummary('en');
  const de = getAdrSummary('de');

  it('links a PDF that exists', () => {
    expect(existsSync(`public${AFUNTO_ADR.pdf}`)).toBe(true);
  });

  it('has the same shape in both languages', () => {
    expect(de.sections).toHaveLength(en.sections.length);
    expect(de.before.stops).toHaveLength(en.before.stops.length);
    expect(de.after.stops).toHaveLength(en.after.stops.length);
  });

  it('is translated section by section', () => {
    de.sections.forEach((section, i) => expect(section.text).not.toBe(en.sections[i].text));
  });

  it('says on the German page that the PDF is in English', () => {
    expect(useTranslations('de')('adr.full')).toContain('Englisch');
  });
});
