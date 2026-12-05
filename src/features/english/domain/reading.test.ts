import { describe, expect, it } from 'vitest';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { exerciseProblems } from './exercise';
import {
  buildReadingTest,
  PARAGRAPH_BREAK,
  passageText,
  passageWordCount,
  pickPassage,
  READING_PASSAGES,
  readingMinutes,
  readingQuestions,
} from './reading';

/** Small seeded random source so results are repeatable. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const allQuestions = READING_PASSAGES.flatMap((p) => readingQuestions(p.id, seeded(1)));

describe('reading passages: content', () => {
  it('has at least 18 passages with unique ids and titles', () => {
    expect(READING_PASSAGES.length).toBeGreaterThanOrEqual(18);
    expect(new Set(READING_PASSAGES.map((p) => p.id)).size).toBe(READING_PASSAGES.length);
    expect(new Set(READING_PASSAGES.map((p) => p.title)).size).toBe(READING_PASSAGES.length);
  });

  it('keeps every passage between 90 and 180 words in two or three paragraphs', () => {
    const bad = READING_PASSAGES.filter(
      (p) =>
        passageWordCount(p) < 90 ||
        passageWordCount(p) > 180 ||
        p.paragraphs.length < 2 ||
        p.paragraphs.length > 3 ||
        p.paragraphs.some((x) => x.trim() === '' || x.includes(PARAGRAPH_BREAK)),
    );
    expect(bad.map((p) => `${p.id}: ${passageWordCount(p)} words`)).toEqual([]);
  });

  it('mixes the levels (about 5 A2, 8 B1 and 5 B2)', () => {
    const count = (level: string) => READING_PASSAGES.filter((p) => p.level === level).length;
    expect(count('A2')).toBeGreaterThanOrEqual(5);
    expect(count('B1')).toBeGreaterThanOrEqual(8);
    expect(count('B2')).toBeGreaterThanOrEqual(5);
    expect(count('A2') + count('B1') + count('B2')).toBe(READING_PASSAGES.length);
  });

  it('covers many kinds of text', () => {
    expect(new Set(READING_PASSAGES.map((p) => p.genre)).size).toBe(READING_PASSAGES.length);
  });

  it('gives each passage exactly four questions with three or four options', () => {
    for (const p of READING_PASSAGES) {
      expect(p.questions, p.id).toHaveLength(4);
      for (const q of p.questions) {
        expect(q.options.length, `${p.id}: ${q.prompt}`).toBeGreaterThanOrEqual(3);
        expect(q.options.length, `${p.id}: ${q.prompt}`).toBeLessThanOrEqual(4);
        expect(q.options, `${p.id}: ${q.prompt}`).toContain(q.answer);
      }
    }
  });

  it('spreads the question types and uses several types in each passage', () => {
    const types = new Set(READING_PASSAGES.flatMap((p) => p.questions.map((q) => q.type)));
    expect(types).toEqual(new Set(['main', 'detail', 'inference', 'vocab', 'tfng']));
    for (const p of READING_PASSAGES) {
      expect(new Set(p.questions.map((q) => q.type)).size, p.id).toBeGreaterThanOrEqual(3);
      expect(
        p.questions.filter((q) => q.type === 'tfng'),
        p.id,
      ).toHaveLength(1);
    }
  });

  it('uses True / False / Not given options in a fixed order, with a mix of answers', () => {
    const tfng = READING_PASSAGES.flatMap((p) => p.questions.filter((q) => q.type === 'tfng'));
    expect(tfng.length).toBe(READING_PASSAGES.length);
    for (const q of tfng) {
      expect(q.options, q.prompt).toEqual(['True', 'False', 'Not given']);
      expect(['True', 'False', 'Not given']).toContain(q.answer);
      expect(q.prompt.endsWith('.'), q.prompt).toBe(true);
    }
    for (const answer of ['True', 'False', 'Not given']) {
      expect(tfng.filter((q) => q.answer === answer).length, answer).toBeGreaterThanOrEqual(3);
    }
    // Other questions never use those options.
    const others = READING_PASSAGES.flatMap((p) => p.questions.filter((q) => q.type !== 'tfng'));
    for (const q of others) expect(q.options).not.toContain('Not given');
  });
});

describe('reading questions', () => {
  it('passes the shared structural checks for every question', () => {
    expect(allQuestions).toHaveLength(READING_PASSAGES.length * 4);
    expect(exerciseProblems(allQuestions)).toEqual([]);
  });

  it('carries the whole text, the reading kind and the right answer', () => {
    for (const p of READING_PASSAGES) {
      const questions = readingQuestions(p.id, seeded(7));
      expect(questions).toHaveLength(4);
      p.questions.forEach((source, i) => {
        const q = questions[i]!;
        expect(q.passage).toBe(passageText(p));
        expect(q.passage?.split(PARAGRAPH_BREAK)).toEqual(p.paragraphs);
        expect(q.kind).toBe('Reading');
        expect(q.prompt).toBe(source.prompt);
        expect(q.options[q.correct]).toBe(source.answer);
        expect([...q.options].sort()).toEqual([...source.options].sort());
      });
    }
  });

  it('is deterministic with a seeded random and varies with another seed', () => {
    const id = READING_PASSAGES[0]!.id;
    expect(readingQuestions(id, seeded(3))).toEqual(readingQuestions(id, seeded(3)));
    const orders = new Set(
      Array.from({ length: 20 }, (_, s) =>
        readingQuestions(id, seeded(s))
          .map((q) => q.options.join('|'))
          .join('/'),
      ),
    );
    expect(orders.size).toBeGreaterThan(1);
  });

  it('does not shuffle True / False / Not given', () => {
    for (const q of allQuestions.filter((x) => x.options.includes('Not given'))) {
      expect(q.options).toEqual(['True', 'False', 'Not given']);
      expect(q.instruction).toContain('true, false or not given');
    }
  });

  it('returns nothing for an unknown passage', () => {
    expect(readingQuestions('no-such-passage')).toEqual([]);
  });
});

describe('buildReadingTest', () => {
  it('returns the four questions of one passage', () => {
    for (let seed = 0; seed < 30; seed++) {
      const questions = buildReadingTest(seeded(seed));
      expect(questions).toHaveLength(4);
      expect(new Set(questions.map((q) => q.passage)).size).toBe(1);
      const passage = READING_PASSAGES.find((p) => passageText(p) === questions[0]!.passage);
      expect(passage).toBeDefined();
      expect(questions.map((q) => q.id)).toEqual([1, 2, 3, 4].map((n) => `${passage!.id}-${n}`));
    }
  });

  it('is repeatable for the same seed and works without arguments', () => {
    expect(buildReadingTest(seeded(11))).toEqual(buildReadingTest(seeded(11)));
    expect(buildReadingTest()).toHaveLength(4);
  });

  it('leans towards B1 but reaches every level', () => {
    const random = seeded(42);
    const counts = { A2: 0, B1: 0, B2: 0 };
    for (let i = 0; i < 600; i++) counts[pickPassage(random).level]++;
    expect(counts.B1).toBeGreaterThan(counts.A2);
    expect(counts.B1).toBeGreaterThan(counts.B2);
    expect(counts.A2).toBeGreaterThan(0);
    expect(counts.B2).toBeGreaterThan(0);
  });
});

describe('readingMinutes', () => {
  it('is words / 120 rounded up, at least one minute', () => {
    const base = READING_PASSAGES[0]!;
    expect(readingMinutes({ ...base, paragraphs: ['one two three'] })).toBe(1);
    expect(readingMinutes({ ...base, paragraphs: [Array(120).fill('w').join(' ')] })).toBe(1);
    expect(readingMinutes({ ...base, paragraphs: [Array(121).fill('w').join(' ')] })).toBe(2);
    for (const p of READING_PASSAGES) {
      expect(readingMinutes(p)).toBe(Math.max(1, Math.ceil(passageWordCount(p) / 120)));
      expect(readingMinutes(p)).toBeLessThanOrEqual(2);
    }
  });
});

describe('Vietnamese for the reading passages', () => {
  const strings = [
    ...READING_PASSAGES.flatMap((p) => [
      p.title,
      p.genre,
      ...p.paragraphs,
      ...p.questions.flatMap((q) => [q.prompt, q.explanation]),
    ]),
    ...allQuestions.map((q) => q.instruction),
  ];

  it('covers every title, genre, paragraph, prompt, explanation and instruction', () => {
    expect(missingTranslations(strings)).toEqual([]);
  });

  it('keeps placeholders identical', () => {
    expect(placeholderMismatches(strings)).toEqual([]);
  });
});
