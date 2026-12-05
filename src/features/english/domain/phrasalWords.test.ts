import { describe, expect, it } from 'vitest';
import { maskExample } from './practice';
import { WORDS } from './vocabulary';
import { CAREER_WORDS } from './words/career';
import { PHRASAL_WORDS } from './words/phrasal';

describe('career and phrasal word lists', () => {
  it('are well stocked and use their own topic', () => {
    expect(CAREER_WORDS.length).toBeGreaterThanOrEqual(55);
    expect(PHRASAL_WORDS.length).toBeGreaterThanOrEqual(60);
    expect(CAREER_WORDS.every((w) => w.topic === 'career')).toBe(true);
    expect(PHRASAL_WORDS.every((w) => w.topic === 'phrasal')).toBe(true);
  });

  it('every phrasal verb appears literally in its example and can be masked for the cloze', () => {
    for (const word of PHRASAL_WORDS) {
      expect(word.pos, word.id).toBe('verb');
      expect(word.example.toLowerCase(), word.id).toContain(word.term);
      expect(maskExample(word), word.id).not.toBeNull();
    }
  });

  it('every career example can be masked for the cloze', () => {
    for (const word of CAREER_WORDS) expect(maskExample(word), word.id).not.toBeNull();
  });

  it('have definitions ending in a full stop, unique across all words', () => {
    for (const word of [...CAREER_WORDS, ...PHRASAL_WORDS]) {
      expect(word.definition.endsWith('.'), word.id).toBe(true);
    }
    const defs = WORDS.map((w) => w.definition);
    expect(new Set(defs).size).toBe(defs.length);
    const examples = WORDS.map((w) => w.example);
    expect(new Set(examples).size).toBe(examples.length);
  });
});
