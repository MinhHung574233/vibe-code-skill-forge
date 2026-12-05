import { describe, expect, it } from 'vitest';
import { viEntry } from '@/i18n/core';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { exerciseProblems, type ExerciseQuestion } from './exercise';
import {
  allCollocationQuestions,
  allOddOneOutQuestions,
  allSynonymQuestions,
  allWordFormQuestions,
  buildCollocationSet,
  buildOddOneOutSet,
  buildSynonymSet,
  buildUsageMix,
  buildWordFormSet,
} from './usage';
import {
  COLLOCATIONS,
  ODD_GROUPS,
  SYNONYMS,
  USAGE_INSTRUCTION,
  USAGE_KIND,
  WORD_FORMS,
} from './usageData';

/** Mulberry32: a small seeded generator so every run builds the same sets. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEEDS = [1, 2, 3, 7, 42, 99, 2024, 31337];
const BIG = 100_000;

const BUILDERS = {
  synonyms: buildSynonymSet,
  'word-forms': buildWordFormSet,
  collocations: buildCollocationSet,
  'odd-one-out': buildOddOneOutSet,
} as const;

const EVERYTHING = (seed: number): ExerciseQuestion[] => [
  ...allSynonymQuestions(seeded(seed)),
  ...allWordFormQuestions(seeded(seed)),
  ...allCollocationQuestions(seeded(seed)),
  ...allOddOneOutQuestions(seeded(seed)),
];

const lower = (s: string) => s.toLowerCase();

describe('the content has enough material', () => {
  it('has the planned number of items per kind', () => {
    expect(SYNONYMS.length).toBeGreaterThanOrEqual(110);
    expect(WORD_FORMS.length).toBeGreaterThanOrEqual(90);
    expect(COLLOCATIONS.length).toBeGreaterThanOrEqual(110);
    expect(ODD_GROUPS.length).toBeGreaterThanOrEqual(90);
  });

  it('gives synonym entries a word, an example that uses it, and a note', () => {
    const words = SYNONYMS.map((e) => lower(e.word));
    expect(new Set(words).size).toBe(words.length);
    for (const e of SYNONYMS) {
      expect(lower(e.example), e.word).toContain(lower(e.word));
      expect(e.note.trim().length, e.word).toBeGreaterThan(8);
      expect(lower(e.synonym), e.word).not.toBe(lower(e.word));
      if (e.opposite) expect([lower(e.word), lower(e.synonym)]).not.toContain(lower(e.opposite));
    }
    // Both question forms exist: opposites for a good part of the list.
    expect(SYNONYMS.filter((e) => e.opposite).length).toBeGreaterThanOrEqual(60);
  });

  it('has a four-form family and one gap in every word-form sentence', () => {
    for (const w of WORD_FORMS) {
      expect(w.forms, w.sentence).toHaveLength(4);
      expect(new Set(w.forms.map(lower)).size, w.sentence).toBe(4);
      expect(w.forms, w.sentence).toContain(w.answer);
      expect(w.sentence.split('___'), w.sentence).toHaveLength(2);
    }
    const families = WORD_FORMS.map((w) => w.forms[0]);
    expect(new Set(families).size).toBe(families.length);
  });

  it('has three wrong options per collocation and no duplicate collocation', () => {
    const phrases = COLLOCATIONS.map((c) => lower(c.phrase));
    expect(new Set(phrases).size).toBe(phrases.length);
    for (const c of COLLOCATIONS) {
      expect(c.wrong, c.phrase).toHaveLength(3);
      expect(new Set([c.answer, ...c.wrong].map(lower)).size, c.phrase).toBe(4);
      if (c.kind === 'blank') expect(c.partner, c.phrase).toContain('___');
    }
  });

  it('has odd-one-out groups of four distinct words', () => {
    const odds = ODD_GROUPS.map((g) => g.odd);
    expect(new Set(odds).size).toBe(odds.length);
    for (const g of ODD_GROUPS) {
      expect(new Set([...g.same, g.odd]).size, g.odd).toBe(4);
      expect(g.same).toHaveLength(3);
    }
    const keys = ODD_GROUPS.map((g) => [...g.same, g.odd].sort().join('|'));
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('the sets', () => {
  it('build 10 questions of each kind, and the whole pool when asked for more', () => {
    for (const [name, build] of Object.entries(BUILDERS)) {
      expect(build(10, seeded(5)), name).toHaveLength(10);
    }
    expect(buildWordFormSet(BIG, seeded(1))).toHaveLength(WORD_FORMS.length);
    expect(buildCollocationSet(BIG, seeded(1))).toHaveLength(COLLOCATIONS.length);
    expect(buildOddOneOutSet(BIG, seeded(1))).toHaveLength(ODD_GROUPS.length);
    expect(buildSynonymSet(BIG, seeded(1))).toHaveLength(SYNONYMS.length);
    expect(buildSynonymSet(0, seeded(1))).toEqual([]);
  });

  it('are structurally sound for many seeds, over the whole pool', () => {
    for (const seed of SEEDS) {
      for (const [name, build] of Object.entries(BUILDERS)) {
        expect(exerciseProblems(build(BIG, seeded(seed))), `${name} seed ${seed}`).toEqual([]);
      }
      expect(exerciseProblems(EVERYTHING(seed)), `all, seed ${seed}`).toEqual([]);
    }
  });

  it('are deterministic for a seed and differ between seeds', () => {
    for (const build of Object.values(BUILDERS)) {
      expect(build(10, seeded(11))).toEqual(build(10, seeded(11)));
      expect(build(10, seeded(11))).not.toEqual(build(10, seeded(12)));
    }
    expect(buildUsageMix(12, seeded(3))).toEqual(buildUsageMix(12, seeded(3)));
  });

  it('never repeat an item inside one set', () => {
    for (const seed of SEEDS) {
      for (const [name, build] of Object.entries(BUILDERS)) {
        const set = build(BIG, seeded(seed));
        expect(new Set(set.map((q) => q.id)).size, `${name} ${seed}`).toBe(set.length);
        expect(new Set(set.map((q) => q.prompt)).size, `${name} ${seed}`).toBe(set.length);
      }
      // A synonym set never asks about the same word twice (no "closest" and "opposite" pair).
      const words = buildSynonymSet(BIG, seeded(seed)).map((q) => q.id.replace(/^(syn|opp)-/, ''));
      expect(new Set(words).size).toBe(words.length);
    }
  });

  it('label every question with an English kind and instruction', () => {
    const kinds = new Set<string>(Object.values(USAGE_KIND));
    const instructions = new Set<string>(Object.values(USAGE_INSTRUCTION));
    for (const q of EVERYTHING(1)) {
      expect(kinds.has(q.kind), q.id).toBe(true);
      expect(instructions.has(q.instruction), q.id).toBe(true);
      expect(q.options).toHaveLength(4);
    }
  });

  it('shuffle the options, so the answer is not always in the same place', () => {
    const positions = new Set(allCollocationQuestions(seeded(9)).map((q) => q.correct));
    expect(positions.size).toBe(4);
  });
});

describe('synonyms and opposites', () => {
  const all = allSynonymQuestions(seeded(5));
  const byId = new Map(all.map((q) => [q.id, q]));

  it('asks a closest-meaning question for every word and an opposite one where it exists', () => {
    expect(all.filter((q) => q.id.startsWith('syn-'))).toHaveLength(SYNONYMS.length);
    expect(all.filter((q) => q.id.startsWith('opp-'))).toHaveLength(
      SYNONYMS.filter((e) => e.opposite).length,
    );
  });

  it('has the right answer, and wrong options that are never the word, its synonym or its opposite', () => {
    for (const e of SYNONYMS) {
      const syn = byId.get(`syn-${e.word}`);
      expect(syn, e.word).toBeDefined();
      expect(syn?.options[syn.correct]).toBe(e.synonym);
      for (const [i, option] of (syn?.options ?? []).entries()) {
        if (i === syn?.correct) continue;
        expect([e.word, e.synonym, e.opposite], `${e.word}: ${option}`).not.toContain(option);
      }
      if (e.opposite) {
        const opp = byId.get(`opp-${e.word}`);
        expect(opp?.options[opp.correct]).toBe(e.opposite);
        for (const [i, option] of (opp?.options ?? []).entries()) {
          if (i === opp?.correct) continue;
          expect([e.word, e.synonym, e.opposite], `${e.word}: ${option}`).not.toContain(option);
        }
      }
    }
  });

  it('never offers a word from the same meaning family as a wrong option', () => {
    // A hand-picked list of pairs that must never be offered together.
    const forbidden: [string, string][] = [
      ['check', 'inspect'],
      ['examine', 'verify'],
      ['allow', 'authorise'],
      ['approve', 'permit'],
      ['find', 'spot'],
      ['notice', 'locate'],
      ['big', 'huge'],
      ['important', 'essential'],
      ['necessary', 'significant'],
      ['mistake', 'issue'],
      ['problem', 'difficulty'],
      ['quickly', 'instantly'],
    ];
    for (const seed of SEEDS) {
      const questions = allSynonymQuestions(seeded(seed));
      for (const [word, bad] of forbidden) {
        const q = questions.find((x) => x.id === `syn-${word}`);
        if (q) expect(q.options, `${word}: ${bad}`).not.toContain(bad);
      }
    }
  });

  it('offers wrong options of the same kind of word', () => {
    // A string such as "start" can be a verb and a noun: record every kind it is listed as.
    const kinds = new Map<string, Set<string>>();
    const note = (word: string | undefined, pos: string) => {
      if (word) kinds.set(word, (kinds.get(word) ?? new Set()).add(pos));
    };
    for (const e of SYNONYMS) {
      note(e.word, e.pos);
      note(e.synonym, e.pos);
      note(e.opposite, e.pos);
    }
    for (const e of SYNONYMS) {
      for (const id of [`syn-${e.word}`, `opp-${e.word}`]) {
        const q = byId.get(id);
        for (const option of q?.options ?? []) {
          expect(kinds.get(option)?.has(e.pos), `${id}: ${option}`).toBe(true);
        }
      }
    }
  });
});

describe('word forms', () => {
  it('offers exactly the four forms of the family and asks the sentence as the prompt', () => {
    const questions = allWordFormQuestions(seeded(4));
    expect(questions).toHaveLength(WORD_FORMS.length);
    for (const [i, q] of questions.entries()) {
      const item = WORD_FORMS[i]!;
      expect([...q.options].sort()).toEqual([...item.forms].sort());
      expect(q.options[q.correct]).toBe(item.answer);
      expect(q.prompt).toBe(item.sentence);
      expect(q.explanation).toContain('The gap needs');
      expect(q.explanation).toContain(`“${item.answer}”`);
    }
  });

  it('names the part of speech in the explanation', () => {
    for (const q of allWordFormQuestions(seeded(4))) {
      expect(q.explanation).toMatch(
        /needs (a noun|a verb|an adjective|an adverb|a past participle):/,
      );
    }
  });
});

describe('collocations', () => {
  it('has the answer among the options and the three listed wrong ones', () => {
    for (const [i, q] of allCollocationQuestions(seeded(8)).entries()) {
      const item = COLLOCATIONS[i]!;
      expect(q.options[q.correct]).toBe(item.answer);
      expect([...q.options].sort()).toEqual([item.answer, ...item.wrong].sort());
      expect(q.explanation).toContain(`“${item.phrase}”`);
    }
  });

  it('writes the prompt for each kind', () => {
    const [verb] = allCollocationQuestions(seeded(1));
    expect(verb?.prompt).toBe('Which verb goes with “a decision”?');
    const adjective = allCollocationQuestions(seeded(1)).find((q) => q.id === 'col-heavy-traffic');
    expect(adjective?.prompt).toBe('Which adjective goes with “traffic”?');
    const blank = allCollocationQuestions(seeded(1)).find((q) => q.id === 'col-rush-hour');
    expect(blank?.prompt).toBe('Which word completes “rush ___”?');
  });
});

describe('odd one out', () => {
  it('has the odd word as the answer and the three shared words as the others', () => {
    for (const [i, q] of allOddOneOutQuestions(seeded(2)).entries()) {
      const group = ODD_GROUPS[i]!;
      expect(q.options[q.correct]).toBe(group.odd);
      expect([...q.options].sort()).toEqual([...group.same, group.odd].sort());
      expect(q.explanation).toContain(group.category);
      // The prompt lists the words in alphabetical order, so it does not give the answer away.
      for (const word of q.options) expect(q.prompt).toContain(`“${word}”`);
      const listed = [...q.prompt.matchAll(/“([^”]+)”/g)].map((m) => m[1]);
      expect(listed).toEqual([...listed].sort());
    }
  });
});

describe('the mixed set', () => {
  it('mixes the four kinds evenly and keeps exactly the requested number', () => {
    for (const n of [4, 8, 10, 13, 20, 30]) {
      const mix = buildUsageMix(n, seeded(n));
      expect(mix).toHaveLength(n);
      const counts = Object.values(USAGE_KIND).map(
        (kind) => mix.filter((q) => q.kind === kind).length,
      );
      expect(Math.max(...counts) - Math.min(...counts), `n=${n}`).toBeLessThanOrEqual(1);
      expect(exerciseProblems(mix), `n=${n}`).toEqual([]);
    }
  });

  it('does not repeat a question and shuffles the order', () => {
    for (const seed of SEEDS) {
      const mix = buildUsageMix(40, seeded(seed));
      expect(new Set(mix.map((q) => q.id)).size).toBe(40);
    }
    const kinds = buildUsageMix(20, seeded(6)).map((q) => q.kind);
    expect(kinds).not.toEqual([...kinds].sort());
  });
});

describe('Vietnamese for every string the learner sees', () => {
  const questions = EVERYTHING(1);
  const strings = [
    ...questions.flatMap((q) => [q.explanation, q.prompt, q.kind, q.instruction]),
    ...Object.values(USAGE_KIND),
    ...Object.values(USAGE_INSTRUCTION),
  ];

  it('translates every explanation, prompt, kind label and instruction', () => {
    expect(missingTranslations(strings)).toEqual([]);
  });

  it('keeps placeholders identical', () => {
    expect(placeholderMismatches(strings)).toEqual([]);
  });

  it('really translates (not the English text, not a stub)', () => {
    const texts = questions.flatMap((q) => [q.explanation, q.prompt]);
    const same = strings.filter((s) => viEntry(s) === s);
    const short = texts.filter((s) => (viEntry(s) ?? '').length < 8);
    expect(same).toEqual([]);
    expect(short).toEqual([]);
  });

  it('keeps the gap in a translated word-form sentence', () => {
    for (const w of WORD_FORMS) expect(viEntry(w.sentence), w.sentence).toContain('___');
  });

  it('gives each explanation its own Vietnamese text', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const q of questions) {
      const text = viEntry(q.explanation) ?? '';
      const other = seen.get(text);
      if (other !== undefined) clashes.push(`${other} / ${q.id}`);
      seen.set(text, q.id);
    }
    expect(clashes).toEqual([]);
  });
});
