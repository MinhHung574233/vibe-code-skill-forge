import { describe, expect, it } from 'vitest';
import { viEntry } from '@/i18n/core';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { WORDS } from './vocabulary';

describe('Vietnamese glosses of English definitions and examples', () => {
  const strings = WORDS.flatMap((w) => [w.definition, w.example]);

  it('covers every definition and example', () => {
    expect(missingTranslations(strings)).toEqual([]);
  });

  it('keeps placeholders identical', () => {
    expect(placeholderMismatches(strings)).toEqual([]);
  });

  it('really translates (not the English text, not a stub)', () => {
    const same = strings.filter((s) => viEntry(s) === s);
    const short = strings.filter((s) => (viEntry(s) ?? '').length < 8);
    expect(same).toEqual([]);
    expect(short).toEqual([]);
  });

  it('gives each word its own Vietnamese definition', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const w of WORDS) {
      const text = viEntry(w.definition) ?? '';
      const other = seen.get(text);
      if (other !== undefined && other !== w.term) clashes.push(`${other} / ${w.term}`);
      seen.set(text, w.term);
    }
    expect(clashes).toEqual([]);
  });
});
