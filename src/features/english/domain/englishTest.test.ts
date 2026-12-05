import { describe, expect, it } from 'vitest';
import {
  buildEnglishTest,
  buildVocabularyPart,
  estimateLevel,
  skillBreakdown,
  skillOf,
  TEST_PLAN,
  weakestSkill,
  type TestParts,
} from './englishTest';
import { exerciseProblems, type ExerciseQuestion } from './exercise';
import { WORDS } from './vocabulary';

function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a * 1664525 + 1013904223) % 4294967296;
    return a / 4294967296;
  };
}

const fake = (kind: string, n: number, prefix: string): ExerciseQuestion[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `${prefix}-${i}`,
    kind,
    instruction: 'Choose.',
    prompt: `Question ${prefix} ${i}`,
    options: ['a', 'b', 'c'],
    correct: 0,
    explanation: 'Because this is the right answer.',
  }));

const parts: TestParts = {
  grammar: (n) => fake('Grammar', n, 'g'),
  usage: (n) => fake('Synonyms', n, 'u'),
  reading: () => fake('Reading', 4, 'r'),
};

describe('vocabulary part', () => {
  it('builds the requested number of valid, varied questions with unique words', () => {
    const questions = buildVocabularyPart(WORDS, 12, seeded(3));
    expect(questions).toHaveLength(12);
    expect(exerciseProblems(questions)).toEqual([]);
    expect(new Set(questions.map((q) => q.id)).size).toBe(12);
    expect(new Set(questions.map((q) => q.instruction)).size).toBe(3);
    expect(questions.every((q) => q.kind === 'Vocabulary')).toBe(true);
  });

  it('puts the right answer in the options and keeps the distractors different', () => {
    for (const q of buildVocabularyPart(WORDS, 30, seeded(8))) {
      expect(q.options[q.correct]).toBeDefined();
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });

  it('is deterministic for a seed', () => {
    const a = buildVocabularyPart(WORDS, 10, seeded(5)).map((q) => q.id);
    const b = buildVocabularyPart(WORDS, 10, seeded(5)).map((q) => q.id);
    expect(a).toEqual(b);
  });
});

describe('the whole test', () => {
  it('has 30 questions in the order vocabulary, usage, grammar, reading', () => {
    const test = buildEnglishTest(WORDS, parts, seeded(1));
    expect(test).toHaveLength(TEST_PLAN.vocabulary + TEST_PLAN.usage + TEST_PLAN.grammar + 4);
    expect(test).toHaveLength(30);
    expect(test.slice(0, 10).every((q) => skillOf(q) === 'Vocabulary')).toBe(true);
    expect(test.slice(10, 18).every((q) => skillOf(q) === 'Word usage')).toBe(true);
    expect(test.slice(18, 26).every((q) => skillOf(q) === 'Grammar')).toBe(true);
    expect(test.slice(26).every((q) => skillOf(q) === 'Reading')).toBe(true);
  });
});

describe('level estimate', () => {
  it('maps the share of right answers to a rough level', () => {
    expect(estimateLevel(30, 30)).toMatchObject({ code: 'C1', percent: 100 });
    expect(estimateLevel(24, 30).code).toBe('C1');
    expect(estimateLevel(23, 30).code).toBe('B2');
    expect(estimateLevel(18, 30).code).toBe('B2');
    expect(estimateLevel(17, 30).code).toBe('B1');
    expect(estimateLevel(12, 30).code).toBe('B1');
    expect(estimateLevel(11, 30).code).toBe('A2');
    expect(estimateLevel(0, 0)).toMatchObject({ code: 'A2', percent: 0 });
  });
});

describe('skill breakdown', () => {
  it('counts each skill and names the weakest', () => {
    const test = buildEnglishTest(WORDS, parts, seeded(2));
    const results = test.map((q) => skillOf(q) !== 'Grammar');
    const scores = skillBreakdown(results, test);
    expect(scores.map((s) => s.skill)).toEqual(['Vocabulary', 'Word usage', 'Grammar', 'Reading']);
    expect(scores.find((s) => s.skill === 'Grammar')).toMatchObject({ correct: 0, total: 8 });
    expect(scores.find((s) => s.skill === 'Vocabulary')).toMatchObject({ correct: 10, total: 10 });
    expect(weakestSkill(scores)).toBe('Grammar');
  });

  it('skips skills that were not reached and handles no scores', () => {
    const test = buildEnglishTest(WORDS, parts, seeded(2));
    expect(skillBreakdown([true, false], test)).toEqual([
      { skill: 'Vocabulary', correct: 1, total: 2 },
    ]);
    expect(weakestSkill([])).toBeNull();
  });
});
