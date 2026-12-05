import { describe, expect, it } from 'vitest';
import { NEW_CARD, type StudyRow } from './srs';
import {
  BLANK,
  buildClozeQuestion,
  buildClozeSet,
  buildListeningSet,
  buildMeaningSet,
  buildSpeedSet,
  buildSpellingSet,
  buildWeakSet,
  checkSpelling,
  compactLetters,
  isWeak,
  longestStreak,
  maskExample,
  weakWords,
  wordForms,
  type ChoiceQuestion,
  type PracticeQuestion,
} from './practice';
import { WORDS, type Word } from './vocabulary';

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

const byId = new Map(WORDS.map((w) => [w.id, w]));
const word = (term: string): Word => {
  const found = WORDS.find((w) => w.term === term);
  if (!found) throw new Error(`no such word ${term}`);
  return found;
};

function expectUniqueOptions(q: ChoiceQuestion) {
  expect(q.options).toHaveLength(4);
  expect(new Set(q.options.map((o) => o.toLowerCase())).size).toBe(4);
  expect(q.correct).toBeGreaterThanOrEqual(0);
  expect(q.correct).toBeLessThan(4);
}

describe('word forms and masking', () => {
  it('knows common inflections', () => {
    expect(wordForms('deprecate')).toEqual(expect.arrayContaining(['deprecated', 'deprecating']));
    expect(wordForms('commit')).toEqual(expect.arrayContaining(['committed', 'committing']));
    expect(wordForms('query')).toEqual(expect.arrayContaining(['queries', 'queried']));
    expect(wordForms('build')).toContain('built');
  });

  it('masks an inflected surface form and reports it', () => {
    const w: Word = {
      ...word('algorithm'),
      term: 'deprecate',
      example: 'This API was deprecated last year.',
    };
    expect(maskExample(w)).toEqual({
      text: `This API was ${BLANK} last year.`,
      surface: 'deprecated',
    });
  });

  it('masks every occurrence, ignores case and accepts hyphen or space variants', () => {
    const w: Word = {
      ...word('algorithm'),
      term: 'front-end',
      example: 'Front end work and the front-end build.',
    };
    expect(maskExample(w)?.text).toBe(`${BLANK} work and the ${BLANK} build.`);
  });

  it('does not mask part of a longer word', () => {
    const w: Word = { ...word('algorithm'), term: 'log', example: 'Open the catalog now.' };
    expect(maskExample(w)).toBeNull();
  });

  it('turns "a"/"an" before the blank into "a/an" so the article gives nothing away', () => {
    const w: Word = {
      ...word('algorithm'),
      term: 'API',
      example: 'We exposed an API for partners.',
    };
    expect(maskExample(w)?.text).toBe(`We exposed a/an ${BLANK} for partners.`);
  });

  it('yields a valid blank for every one of the bundled words', () => {
    for (const w of WORDS) {
      const blank = maskExample(w);
      expect(blank, `${w.term}: ${w.example}`).not.toBeNull();
      expect(blank!.text).toContain(BLANK);
      // The term is really gone from the visible text.
      expect(blank!.text.toLowerCase()).not.toContain(blank!.surface.toLowerCase());
    }
  });
});

describe('cloze questions', () => {
  it('builds a valid question with exactly one right option for all words', () => {
    const rng = seeded(7);
    for (const w of WORDS) {
      const q = buildClozeQuestion(w, WORDS, rng);
      expect(q, w.term).not.toBeNull();
      expectUniqueOptions(q!);
      expect(q!.options[q!.correct]).toBe(w.term);
      expect(q!.prompt).toContain(BLANK);
      expect(q!.surface).toBeTruthy();
      const others = q!.options.filter((_, i) => i !== q!.correct);
      for (const other of others) {
        expect(other).not.toBe(w.term);
        // No wrong option appears in the visible sentence, and none fits the blank as well.
        const otherWord = WORDS.find((x) => x.term === other)!;
        expect(maskExample({ ...w, term: otherWord.term }), `${w.term} vs ${other}`).toBeNull();
      }
    }
  });

  it('prefers distractors of the same part of speech and topic', () => {
    const w = word('algorithm');
    const sameKind = WORDS.filter((x) => x.pos === w.pos && x.topic === w.topic && x.id !== w.id);
    expect(sameKind.length).toBeGreaterThanOrEqual(3);
    for (let seed = 1; seed <= 10; seed++) {
      const q = buildClozeQuestion(w, WORDS, seeded(seed))!;
      for (const option of q.options) {
        if (option === w.term) continue;
        const candidate = WORDS.find((x) => x.term === option)!;
        expect(candidate.pos).toBe(w.pos);
        expect(candidate.topic).toBe(w.topic);
      }
    }
  });

  it('is deterministic for a seed and differs between seeds', () => {
    const a = buildClozeSet(WORDS, 10, seeded(3));
    const b = buildClozeSet(WORDS, 10, seeded(3));
    const c = buildClozeSet(WORDS, 10, seeded(4));
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect(a).toHaveLength(10);
    expect(new Set(a.map((q) => q.wordId)).size).toBe(10);
  });
});

describe('meaning match, listening and spelling sets', () => {
  it('meaning match alternates directions with unique options', () => {
    const set = buildMeaningSet(WORDS, 10, seeded(1));
    expect(set).toHaveLength(10);
    set.forEach((q, i) => {
      expectUniqueOptions(q);
      const w = byId.get(q.wordId)!;
      if (i % 2 === 0) {
        expect(q.kind).toBe('term-to-meaning');
        expect(q.prompt).toBe(w.term);
        expect(q.options[q.correct]).toBe(w.vi);
      } else {
        expect(q.kind).toBe('meaning-to-term');
        expect(q.prompt).toBe(w.vi);
        expect(q.options[q.correct]).toBe(w.term);
      }
    });
  });

  it('every word gets valid meaning and listening questions', () => {
    for (const w of WORDS) {
      for (const dir of ['term-to-meaning', 'meaning-to-term'] as const) {
        const [q] = buildMeaningSet([w, ...WORDS.filter((x) => x !== w)], 1, () => 0);
        expect(q).toBeDefined();
        void dir;
      }
    }
    const everyListening = buildListeningSet(WORDS, WORDS.length, seeded(5));
    expect(everyListening).toHaveLength(WORDS.length);
    for (const q of everyListening) {
      expectUniqueOptions(q);
      expect(q.prompt).toBe('');
      const w = byId.get(q.wordId)!;
      expect(q.options[q.correct]).toBe(q.kind === 'listen-term' ? w.term : w.vi);
    }
    expect(new Set(everyListening.map((q) => q.kind))).toEqual(
      new Set(['listen-term', 'listen-meaning']),
    );
  });

  it('never repeats a word within a set and caps the count', () => {
    expect(new Set(buildSpellingSet(WORDS, 10, seeded(2)).map((q) => q.wordId)).size).toBe(10);
    expect(buildSpellingSet(WORDS.slice(0, 3), 10, seeded(2))).toHaveLength(3);
    expect(buildSpellingSet(WORDS, 0, seeded(2))).toEqual([]);
  });

  it('spelling questions carry the Vietnamese meaning, definition and answer', () => {
    const [q] = buildSpellingSet([word('variable')], 1, seeded(1));
    expect(q).toEqual({
      type: 'spelling',
      kind: 'spelling',
      wordId: 'variable',
      meaning: word('variable').vi,
      definition: word('variable').definition,
      term: 'variable',
    });
  });
});

describe('speed round', () => {
  it('builds 20 questions that mix every mode', () => {
    const set = buildSpeedSet(WORDS, seeded(9));
    expect(set).toHaveLength(20);
    expect(new Set(set.map((q) => q.wordId)).size).toBe(20);
    const kinds = new Set(set.map((q) => q.kind));
    expect(kinds).toEqual(
      new Set([
        'cloze',
        'term-to-meaning',
        'meaning-to-term',
        'spelling',
        'listen-term',
        'listen-meaning',
      ]),
    );
    for (const q of set) if (q.type === 'choice') expectUniqueOptions(q);
  });

  it('leaves out listening when speech is unavailable', () => {
    const set = buildSpeedSet(WORDS, seeded(9), { speech: false });
    expect(set).toHaveLength(20);
    expect(set.some((q) => q.kind.startsWith('listen'))).toBe(false);
  });
});

function row(over: Partial<StudyRow> & { wordId: string }): StudyRow & { lastReviewedAt: number } {
  return { ...NEW_CARD, state: 'review', repetitions: 2, lastReviewedAt: 1000, ...over };
}

describe('weak words', () => {
  const ids = WORDS.slice(0, 6).map((w) => w.id);
  it('ranks by lapses, then ease, ignoring healthy and unseen words', () => {
    const progress = new Map<string, StudyRow & { lastReviewedAt: number }>([
      [ids[0]!, row({ wordId: ids[0]!, lapses: 1, ease: 2.5 })],
      [ids[1]!, row({ wordId: ids[1]!, lapses: 3, ease: 2.0 })],
      [ids[2]!, row({ wordId: ids[2]!, lapses: 0, ease: 1.4 })],
      [ids[3]!, row({ wordId: ids[3]!, lapses: 0, ease: 2.5 })],
      [ids[4]!, row({ wordId: ids[4]!, lapses: 0, ease: 2.6 })],
    ]);
    expect(weakWords(WORDS, progress).map((w) => w.id)).toEqual([ids[1], ids[0], ids[2]]);
    expect(isWeak({ lapses: 0, ease: 2.5 })).toBe(false);
    expect(isWeak({ lapses: 0, ease: 2.36 })).toBe(true);
    expect(weakWords(WORDS, progress, 2)).toHaveLength(2);
  });

  it('builds one question per weak word, deterministically, and none when nothing is weak', () => {
    const progress = new Map(ids.map((id, i) => [id, row({ wordId: id, lapses: i + 1 })] as const));
    const a = buildWeakSet(WORDS, progress, seeded(1));
    expect(a).toHaveLength(6);
    expect(new Set(a.map((q) => q.wordId))).toEqual(new Set(ids));
    expect(buildWeakSet(WORDS, progress, seeded(1))).toEqual(a);
    expect(buildWeakSet(WORDS, new Map(), seeded(1))).toEqual([]);
  });
});

describe('spelling checker', () => {
  it('accepts case, extra spaces and hyphen or space variants', () => {
    expect(checkSpelling('Algorithm', 'algorithm').correct).toBe(true);
    expect(checkSpelling('  algorithm  ', 'algorithm').correct).toBe(true);
    expect(checkSpelling('pull   request', 'pull request').correct).toBe(true);
    expect(checkSpelling('pull-request', 'pull request').correct).toBe(true);
    expect(checkSpelling('end to end test', 'end-to-end test').correct).toBe(true);
    expect(checkSpelling('endtoend test', 'end-to-end test').correct).toBe(true);
    expect(checkSpelling('api', 'API').correct).toBe(true);
    expect(checkSpelling('single sign on', 'single sign-on').correct).toBe(true);
  });

  it('points at the first wrong letter', () => {
    const r = checkSpelling('algorythm', 'algorithm');
    expect(r.verdict).toBe('wrong-letter');
    expect(r.firstWrong).toBe(6);
    expect(r.marks.map((m) => m.state).join(',')).toBe(
      'ok,ok,ok,ok,ok,wrong,rest,rest,rest'.replace(/,/g, ','),
    );
    expect(r.letters).toBe(9);
  });

  it('reports too short and too long answers', () => {
    const short = checkSpelling('algo', 'algorithm');
    expect(short.verdict).toBe('too-short');
    expect(short.firstWrong).toBeNull();
    const long = checkSpelling('algorithms', 'algorithm');
    expect(long.verdict).toBe('too-long');
    expect(long.firstWrong).toBe(10);
    expect(long.marks.at(-1)?.state).toBe('wrong');
  });

  it('treats empty input as empty, and counts letters ignoring separators', () => {
    expect(checkSpelling('   ', 'algorithm').verdict).toBe('empty');
    expect(checkSpelling('', 'algorithm').correct).toBe(false);
    expect(checkSpelling('x', 'pull request').letters).toBe(11);
    expect(compactLetters('Front-End_Dev')).toBe('frontenddev');
  });

  it('marks separators neutrally', () => {
    const r = checkSpelling('pull-requst', 'pull request');
    expect(r.marks[4]).toEqual({ char: '-', state: 'separator' });
    expect(r.verdict).toBe('wrong-letter');
  });

  it('accepts the bundled term typed in any of the tolerant variants, for every word', () => {
    for (const w of WORDS) {
      expect(checkSpelling(w.term, w.term).correct).toBe(true);
      expect(checkSpelling(w.term.toUpperCase(), w.term).correct).toBe(true);
      expect(checkSpelling(w.term.replace(/[-\s]+/g, ' '), w.term).correct).toBe(true);
    }
  });
});

describe('longestStreak', () => {
  it('finds the longest run of right answers', () => {
    expect(longestStreak([])).toBe(0);
    expect(longestStreak([true, true, false, true, true, true, false])).toBe(3);
    expect(longestStreak([false, false])).toBe(0);
  });
});

describe('question shape', () => {
  it('every kind used in a speed round is a valid PracticeQuestion', () => {
    const set: PracticeQuestion[] = buildSpeedSet(WORDS, seeded(11));
    for (const q of set) {
      expect(['choice', 'spelling']).toContain(q.type);
    }
  });
});
