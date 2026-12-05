import { describe, expect, it } from 'vitest';
import { QUOTES_B } from './quotesB';
import type { QuoteTag } from './types';

/**
 * Famous names that get attached to quotes they never said. Keep this empty unless the attribution
 * is documented in a primary source; add the quote id here with a comment saying which source.
 */
const MISATTRIBUTION_MAGNETS = ['Albert Einstein', 'Mahatma Gandhi', 'Mark Twain'];
const MAGNET_ALLOWLIST: string[] = [];

function count(tag: QuoteTag): number {
  return QUOTES_B.filter((x) => x.tag === tag).length;
}

describe('QUOTES_B data', () => {
  it('has at least 260 entries', () => {
    expect(QUOTES_B.length).toBeGreaterThanOrEqual(260);
  });

  it('has unique ids with the wb- prefix', () => {
    const ids = QUOTES_B.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^wb-\d{3,}$/);
  });

  it('has unique English text, ignoring case', () => {
    const texts = QUOTES_B.map((x) => x.en.trim().toLowerCase());
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('has a Vietnamese text that is present and different from the English one', () => {
    for (const x of QUOTES_B) {
      expect(x.vi.trim(), x.id).not.toBe('');
      expect(x.vi, x.id).not.toBe(x.en);
    }
  });

  it('keeps every text short', () => {
    for (const x of QUOTES_B) {
      expect(x.en.length, x.id).toBeGreaterThan(5);
      expect(x.en.length, x.id).toBeLessThanOrEqual(220);
      expect(x.vi.length, x.id).toBeLessThanOrEqual(220);
    }
  });

  it('has roughly the planned mix of tags', () => {
    expect(count('engineering')).toBeGreaterThanOrEqual(85);
    expect(count('humor')).toBeGreaterThanOrEqual(85);
    expect(count('proverb')).toBeGreaterThanOrEqual(75);
  });

  it('never has an empty author', () => {
    for (const x of QUOTES_B) {
      if (x.by !== undefined) expect(x.by.trim(), x.id).not.toBe('');
    }
  });

  it('does not credit famous misattribution magnets without a justified allowlist entry', () => {
    for (const x of QUOTES_B) {
      if (x.by !== undefined && MISATTRIBUTION_MAGNETS.includes(x.by)) {
        expect(MAGNET_ALLOWLIST, x.id).toContain(x.id);
      }
    }
  });

  it('does not credit humour or proverbs to a person', () => {
    for (const x of QUOTES_B) {
      if (x.tag === 'humor' || x.tag === 'proverb') expect(x.by, x.id).toBeUndefined();
    }
  });
});
