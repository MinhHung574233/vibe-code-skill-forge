import { describe, expect, it } from 'vitest';
import { maskExample } from './practice';
import { DAILY_WORDS } from './words/daily';
import { IDIOM_WORDS } from './words/idiom';

describe('idiom and daily word lists', () => {
  it('are well stocked and use the right topic', () => {
    expect(IDIOM_WORDS.length).toBeGreaterThanOrEqual(55);
    expect(DAILY_WORDS.length).toBeGreaterThanOrEqual(60);
    expect(IDIOM_WORDS.every((word) => word.topic === 'idiom')).toBe(true);
    expect(DAILY_WORDS.every((word) => word.topic === 'daily')).toBe(true);
  });

  it('every example contains its term as written, so the cloze can hide it', () => {
    for (const word of [...IDIOM_WORDS, ...DAILY_WORDS]) {
      expect(word.example.toLowerCase(), word.id).toContain(word.term.toLowerCase());
      expect(maskExample(word), word.id).not.toBeNull();
    }
  });
});
