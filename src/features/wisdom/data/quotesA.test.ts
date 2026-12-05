import { describe, expect, it } from 'vitest';
import { QUOTES_A } from './quotesA';
import type { QuoteTag } from './types';

/**
 * Quotes credited to these three authors are the most often misattributed on the internet, so any
 * entry naming one of them must be listed here with the reason it is certain.
 *  - wa-206: Einstein, "The important thing is not to stop questioning. Curiosity has its own
 *    reason for existing." Life magazine, 2 May 1955 (interview with William Miller), documented.
 */
const MISATTRIBUTION_ALLOWLIST: readonly string[] = ['wa-206'];
const RISKY_AUTHORS = ['Albert Einstein', 'Mahatma Gandhi', 'Mark Twain'];

const MIN_BY_TAG: Partial<Record<QuoteTag, number>> = {
  philosophy: 65,
  life: 45,
  leadership: 55,
  learning: 36,
  humor: 36,
};

describe('QUOTES_A', () => {
  it('has a large bank', () => {
    expect(QUOTES_A.length).toBeGreaterThanOrEqual(260);
  });

  it('has unique ids and unique English text', () => {
    const ids = new Set(QUOTES_A.map((x) => x.id));
    expect(ids.size).toBe(QUOTES_A.length);
    const texts = new Set(QUOTES_A.map((x) => x.en.trim().toLowerCase()));
    expect(texts.size).toBe(QUOTES_A.length);
  });

  it('uses the wa-NNN id scheme', () => {
    for (const x of QUOTES_A) expect(x.id).toMatch(/^wa-\d{3}$/);
  });

  it('has a Vietnamese rendering that differs from the English', () => {
    for (const x of QUOTES_A) {
      expect(x.vi.trim().length, x.id).toBeGreaterThan(0);
      expect(x.vi.trim(), x.id).not.toBe(x.en.trim());
    }
  });

  it('keeps every line short', () => {
    for (const x of QUOTES_A) {
      expect(x.en.length, `${x.id} en`).toBeLessThanOrEqual(220);
      expect(x.vi.length, `${x.id} vi`).toBeLessThanOrEqual(220);
      expect(x.en.length, `${x.id} en`).toBeGreaterThanOrEqual(10);
    }
  });

  it('covers each tag in roughly the planned proportions', () => {
    for (const [tag, min] of Object.entries(MIN_BY_TAG)) {
      const n = QUOTES_A.filter((x) => x.tag === tag).length;
      expect(n, tag).toBeGreaterThanOrEqual(min);
    }
  });

  it('never has an empty author', () => {
    for (const x of QUOTES_A) {
      if (x.by !== undefined) expect(x.by.trim().length, x.id).toBeGreaterThan(0);
    }
  });

  it('does not credit the commonly misattributed authors unless explicitly allowed', () => {
    for (const x of QUOTES_A) {
      if (x.by !== undefined && RISKY_AUTHORS.includes(x.by)) {
        expect(MISATTRIBUTION_ALLOWLIST, x.id).toContain(x.id);
      }
    }
    for (const id of MISATTRIBUTION_ALLOWLIST) {
      const entry = QUOTES_A.find((x) => x.id === id);
      expect(entry, id).toBeDefined();
      expect(entry?.by).toBe('Albert Einstein');
    }
  });
});
