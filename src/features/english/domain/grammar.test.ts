import { describe, expect, it } from 'vitest';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { exerciseProblems } from './exercise';
import {
  buildGrammarSet,
  grammarCount,
  GRAMMAR_ITEMS,
  GRAMMAR_TOPICS,
  GRAMMAR_TOPIC_IDS,
  isGrammarTopic,
} from './grammar';

/** A small seeded random source so shuffles are repeatable. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const perTopic = (id: string) => GRAMMAR_ITEMS.filter((item) => item.topic === id);

describe('grammar content', () => {
  it('has at least 180 items in at least 12 topics, each with at least 10 items', () => {
    expect(GRAMMAR_ITEMS.length).toBeGreaterThanOrEqual(180);
    expect(GRAMMAR_TOPICS.length).toBeGreaterThanOrEqual(12);
    for (const topic of GRAMMAR_TOPICS) {
      expect(perTopic(topic.id).length, topic.id).toBeGreaterThanOrEqual(10);
    }
  });

  it('describes every topic once and uses only known topics', () => {
    expect(GRAMMAR_TOPICS.map((t) => t.id)).toEqual([...GRAMMAR_TOPIC_IDS]);
    expect(new Set(GRAMMAR_TOPICS.map((t) => t.label)).size).toBe(GRAMMAR_TOPICS.length);
    for (const topic of GRAMMAR_TOPICS) {
      expect(topic.label.trim().length).toBeGreaterThan(3);
      expect(topic.description.trim().length).toBeGreaterThan(10);
    }
    for (const item of GRAMMAR_ITEMS) expect(isGrammarTopic(item.topic)).toBe(true);
    expect(isGrammarTopic('astrology')).toBe(false);
  });

  it('gives every item three or four distinct options with exactly one correct answer', () => {
    for (const item of GRAMMAR_ITEMS) {
      expect(item.options.length, item.id).toBeGreaterThanOrEqual(3);
      expect(item.options.length, item.id).toBeLessThanOrEqual(4);
      expect(
        item.options.filter((o) => o === item.answer),
        item.id,
      ).toHaveLength(1);
      // No option text repeats within an item (ignoring case).
      expect(new Set(item.options.map((o) => o.toLowerCase())).size, item.id).toBe(
        item.options.length,
      );
      for (const option of item.options) expect(option.trim(), item.id).toBe(option);
    }
  });

  it('is either a blank sentence or a choose-the-sentence item', () => {
    for (const item of GRAMMAR_ITEMS) {
      const blanks = item.prompt.split('_____').length - 1;
      if (item.prompt === 'Which sentence is correct?') {
        expect(blanks, item.id).toBe(0);
        for (const option of item.options) expect(option, item.id).toMatch(/[.?!]$/);
      } else {
        expect(blanks, item.id).toBe(1);
      }
      expect(item.instruction.trim().length, item.id).toBeGreaterThan(10);
      expect(item.explanation.trim().length, item.id).toBeGreaterThan(30);
    }
  });

  it('has no duplicate items, prompts or explanations', () => {
    const ids = GRAMMAR_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    const keys = GRAMMAR_ITEMS.map((i) =>
      i.prompt === 'Which sentence is correct?' ? [...i.options].sort().join('|') : i.prompt,
    );
    expect(new Set(keys).size).toBe(keys.length);
    const explanations = GRAMMAR_ITEMS.map((i) => i.explanation);
    expect(new Set(explanations).size).toBe(explanations.length);
    // Two sentence items must not offer the same correct sentence.
    const answers = GRAMMAR_ITEMS.filter((i) => i.prompt === 'Which sentence is correct?').map(
      (i) => i.answer,
    );
    expect(new Set(answers).size).toBe(answers.length);
  });

  it('mixes blank items and sentence items in every topic', () => {
    for (const topic of GRAMMAR_TOPICS) {
      const items = perTopic(topic.id);
      const sentences = items.filter((i) => i.prompt === 'Which sentence is correct?').length;
      expect(sentences, topic.id).toBeGreaterThan(0);
      expect(items.length - sentences, topic.id).toBeGreaterThan(0);
    }
  });
});

describe('buildGrammarSet', () => {
  it('builds structurally valid questions over the whole bank', () => {
    const all = buildGrammarSet(10_000, seeded(1));
    expect(all).toHaveLength(GRAMMAR_ITEMS.length);
    expect(exerciseProblems(all)).toEqual([]);
    for (const q of all) expect(q.kind).toBe('Grammar');
  });

  it('keeps the correct option pointing at the right text', () => {
    const byId = new Map(GRAMMAR_ITEMS.map((i) => [`grammar-${i.id}`, i]));
    for (const q of buildGrammarSet(10_000, seeded(7))) {
      const item = byId.get(q.id);
      expect(item, q.id).toBeDefined();
      expect(q.options[q.correct]).toBe(item?.answer);
      expect([...q.options].sort()).toEqual([...(item?.options ?? [])].sort());
      expect(q.prompt).toBe(item?.prompt);
      expect(q.explanation).toBe(item?.explanation);
    }
  });

  it('never repeats an item inside a set', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const set = buildGrammarSet(60, seeded(seed));
      expect(set).toHaveLength(60);
      expect(new Set(set.map((q) => q.id)).size).toBe(60);
    }
  });

  it('is deterministic with a seeded random and varies with the seed', () => {
    const a = buildGrammarSet(15, seeded(42));
    const b = buildGrammarSet(15, seeded(42));
    const c = buildGrammarSet(15, seeded(43));
    expect(a).toEqual(b);
    expect(a.map((q) => q.id)).not.toEqual(c.map((q) => q.id));
  });

  it('works without a random source or a topic', () => {
    const set = buildGrammarSet(10);
    expect(set).toHaveLength(10);
    expect(exerciseProblems(set)).toEqual([]);
  });

  it('filters by topic and never mixes in other topics', () => {
    for (const topic of GRAMMAR_TOPICS) {
      const set = buildGrammarSet(10, seeded(3), topic.id);
      expect(set).toHaveLength(10);
      for (const q of set) expect(q.id.startsWith(`grammar-${topic.id}-`), q.id).toBe(true);
      expect(grammarCount(topic.id)).toBe(perTopic(topic.id).length);
    }
    expect(grammarCount()).toBe(GRAMMAR_ITEMS.length);
    expect(buildGrammarSet(1000, seeded(3), 'articles')).toHaveLength(grammarCount('articles'));
  });

  it('handles odd counts', () => {
    expect(buildGrammarSet(0)).toEqual([]);
    expect(buildGrammarSet(-5)).toEqual([]);
    expect(buildGrammarSet(2.9, seeded(1))).toHaveLength(2);
  });

  it('mixes topics in a mixed set', () => {
    const topics = new Set(
      buildGrammarSet(40, seeded(9)).map((q) => q.id.split('-').slice(1, -1).join('-')),
    );
    expect(topics.size).toBeGreaterThan(5);
  });

  it('does not always put the correct option in the same position', () => {
    const all = buildGrammarSet(10_000, seeded(11));
    const positions = new Map<number, number>();
    for (const q of all) positions.set(q.correct, (positions.get(q.correct) ?? 0) + 1);
    expect(positions.size).toBeGreaterThanOrEqual(3);
    for (const [position, n] of positions) {
      expect(n / all.length, `position ${position}`).toBeLessThan(0.6);
    }
  });
});

describe('grammar in Vietnamese', () => {
  it('has a Vietnamese entry for every explanation, prompt, instruction and topic text', () => {
    const strings = new Set<string>(['Grammar', 'Which sentence is correct?']);
    for (const item of GRAMMAR_ITEMS) {
      strings.add(item.explanation);
      strings.add(item.instruction);
      strings.add(item.prompt);
    }
    for (const topic of GRAMMAR_TOPICS) {
      strings.add(topic.label);
      strings.add(topic.description);
    }
    expect(missingTranslations(strings)).toEqual([]);
    expect(placeholderMismatches(strings)).toEqual([]);
  });
});
