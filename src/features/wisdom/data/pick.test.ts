import { describe, expect, it } from 'vitest';
import { nextQuote, NO_REPEAT, quoteOfTheDay } from './pick';
import { q, type Quote } from './types';

const pool: Quote[] = Array.from({ length: 60 }, (_, i) =>
  q(`t-${i}`, `English ${i}`, `Tiếng Việt ${i}`, i % 2 === 0 ? 'life' : 'humor'),
);

function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a * 1664525 + 1013904223) % 4294967296;
    return a / 4294967296;
  };
}

describe('quote of the day', () => {
  it('is the same for the same date and varies across dates', () => {
    expect(quoteOfTheDay('2026-12-05', pool)).toBe(quoteOfTheDay('2026-12-05', pool));
    const seen = new Set<string>();
    for (let d = 1; d <= 28; d++) {
      seen.add(quoteOfTheDay(`2026-12-${String(d).padStart(2, '0')}`, pool)?.id ?? '');
    }
    expect(seen.size).toBeGreaterThan(15);
  });

  it('copes with an empty list', () => {
    expect(quoteOfTheDay('2026-12-05', [])).toBeUndefined();
  });
});

describe('next quote', () => {
  it('never repeats the recent ones', () => {
    const random = seeded(7);
    const recent: string[] = [];
    for (let i = 0; i < 200; i++) {
      const next = nextQuote(pool, recent, random);
      expect(next).toBeDefined();
      expect(recent.slice(-Math.min(NO_REPEAT, 30))).not.toContain(next?.id);
      recent.push(next!.id);
    }
  });

  it('can be limited to a tag', () => {
    const random = seeded(3);
    for (let i = 0; i < 40; i++) expect(nextQuote(pool, [], random, 'humor')?.tag).toBe('humor');
  });

  it('still differs from the current one in a tiny pool', () => {
    const two = pool.slice(0, 2);
    expect(nextQuote(two, ['t-0'], seeded(1))?.id).toBe('t-1');
    expect(nextQuote(two.slice(0, 1), ['t-0'], seeded(1))?.id).toBe('t-0');
    expect(nextQuote([], [], seeded(1))).toBeUndefined();
    expect(nextQuote(pool, [], seeded(1), 'leadership')).toBeUndefined();
  });
});
