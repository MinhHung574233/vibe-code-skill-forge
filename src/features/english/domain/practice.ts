import { START_EASE, type StudyRow } from './srs';
import { shuffle } from './quiz';
import type { Word } from './vocabulary';

/**
 * Pure builders for the English practice modes. Everything here is deterministic for a given
 * random source (tests pass a seeded one) and never touches the review schedule.
 */

export type PracticeMode = 'cloze' | 'spelling' | 'listening' | 'match' | 'speed' | 'weak';

export type ChoiceKind =
  'cloze' | 'listen-term' | 'listen-meaning' | 'term-to-meaning' | 'meaning-to-term';

export interface ChoiceQuestion {
  type: 'choice';
  kind: ChoiceKind;
  wordId: string;
  /** What is shown (or hidden, for listening). Cloze: the sentence with `_____` for the term. */
  prompt: string;
  /** Four options, exactly one right. Terms, or Vietnamese meanings for the meaning kinds. */
  options: readonly string[];
  correct: number;
  /** Cloze only: the exact words that were hidden, e.g. "deprecated" for the term "deprecate". */
  surface?: string;
}

export interface SpellingQuestion {
  type: 'spelling';
  kind: 'spelling';
  wordId: string;
  /** The Vietnamese meaning and the English definition shown as clues. */
  meaning: string;
  definition: string;
  /** The answer. */
  term: string;
}

export type PracticeQuestion = ChoiceQuestion | SpellingQuestion;

export const BLANK = '_____';

/* ------------------------------------------------------------------------------------------ */
/* Distractors                                                                                 */
/* ------------------------------------------------------------------------------------------ */

/** Candidates ordered by how plausible a wrong answer they make: same topic and part of speech first. */
function rankedCandidates(
  word: Word,
  words: readonly Word[],
  random: () => number,
  usable: (candidate: Word) => boolean,
): Word[] {
  const pool = words.filter((w) => w.id !== word.id && usable(w));
  const tier = (w: Word) => (w.pos === word.pos ? 0 : 2) + (w.topic === word.topic ? 0 : 1);
  const tiers: Word[][] = [[], [], [], []];
  for (const w of pool) tiers[tier(w)]!.push(w);
  return tiers.flatMap((group) => shuffle(group, random));
}

/** Up to three wrong answers whose text is unique and different from the right one. */
function pickWrong(
  word: Word,
  words: readonly Word[],
  random: () => number,
  text: (w: Word) => string,
  usable: (candidate: Word) => boolean = () => true,
): Word[] {
  const seen = new Set([text(word).toLowerCase()]);
  const out: Word[] = [];
  for (const candidate of rankedCandidates(word, words, random, usable)) {
    const key = text(candidate).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(candidate);
    if (out.length === 3) break;
  }
  return out;
}

function choose(
  kind: ChoiceKind,
  word: Word,
  wrong: readonly Word[],
  text: (w: Word) => string,
  prompt: string,
  random: () => number,
  surface?: string,
): ChoiceQuestion {
  const right = text(word);
  const options = shuffle([right, ...wrong.map(text)], random);
  return {
    type: 'choice',
    kind,
    wordId: word.id,
    prompt,
    options,
    correct: options.indexOf(right),
    ...(surface === undefined ? {} : { surface }),
  };
}

const termOf = (w: Word) => w.term;
const meaningOf = (w: Word) => w.vi;

/* ------------------------------------------------------------------------------------------ */
/* Cloze: the example sentence with the term hidden                                            */
/* ------------------------------------------------------------------------------------------ */

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const IRREGULAR: Record<string, readonly string[]> = {
  build: ['built'],
  run: ['ran'],
  bind: ['bound'],
  send: ['sent'],
  write: ['wrote', 'written'],
  break: ['broke', 'broken'],
  hide: ['hid', 'hidden'],
};

const isVowel = (c: string) => 'aeiou'.includes(c);

/** Plausible surface forms of one word: plural, past tense, -ing, -er, and common irregulars. */
export function wordForms(base: string): string[] {
  const lower = base.toLowerCase();
  const forms = new Set<string>([lower, `${lower}s`, `${lower}es`]);
  const last = lower.slice(-1);
  const beforeLast = lower.slice(-2, -1);
  const consonantY = last === 'y' && beforeLast !== '' && !isVowel(beforeLast);
  if (consonantY) {
    const stem = lower.slice(0, -1);
    for (const suffix of ['ies', 'ied', 'ier']) forms.add(stem + suffix);
  }
  if (last === 'e') {
    const stem = lower.slice(0, -1);
    for (const suffix of ['ed', 'ing', 'er', 'ers', 'ion', 'ions']) forms.add(stem + suffix);
    forms.add(`${lower}d`);
    forms.add(`${lower}r`);
    forms.add(`${lower}rs`);
  } else {
    for (const suffix of ['ed', 'ing', 'er', 'ers']) forms.add(lower + suffix);
    // Doubled final consonant: commit -> committed, log -> logging.
    if (/[^aeiou][aeiou][^aeiouwxy]$/.test(lower)) {
      for (const suffix of ['ed', 'ing', 'er', 'ers']) forms.add(lower + last + suffix);
    }
  }
  for (const irregular of Object.hasOwn(IRREGULAR, lower) ? IRREGULAR[lower]! : []) {
    forms.add(irregular);
  }
  return [...forms];
}

const PATTERNS = new Map<string, RegExp>();

/**
 * A pattern for a term that also accepts inflected forms and hyphen/space variants. Built once
 * per term: distractor checks ask for the pattern of every candidate, so with hundreds of words
 * rebuilding it each time made one question set quadratic. (Callers only use it with replace,
 * which resets lastIndex, or copy its source.)
 */
function termPattern(term: string): RegExp {
  const cached = PATTERNS.get(term);
  if (cached) return cached;
  const built = buildTermPattern(term);
  PATTERNS.set(term, built);
  return built;
}

function buildTermPattern(term: string): RegExp {
  const tokens = term
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
  const separator = '[\\s-]+';
  const alternatives = new Set<string>();
  // Inflect one token at a time: "follow up" -> "followed up", "pull request" -> "pull requests".
  tokens.forEach((_, i) => {
    for (const form of wordForms(tokens[i]!)) {
      alternatives.add(
        tokens.map((token, j) => escapeRegex(j === i ? form : token)).join(separator),
      );
    }
  });
  if (tokens.length === 1) alternatives.add(escapeRegex(tokens[0]!));
  // Longest first, so "deprecated" wins over "deprecate".
  const sorted = [...alternatives].sort((a, b) => b.length - a.length);
  // Group 1 is the character before the match (no lookbehind: older iOS Safari lacks it).
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${sorted.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
}

export interface ClozeBlank {
  /** The sentence with every occurrence of the term replaced by `_____`. */
  text: string;
  /** The first hidden surface form, exactly as written in the sentence. */
  surface: string;
}

/** Hides the term (in any common inflected form) in its example sentence; null if it is not found. */
export function maskExample(word: Word): ClozeBlank | null {
  const pattern = termPattern(word.term);
  const first = new RegExp(pattern.source, 'iu').exec(word.example);
  if (!first) return null;
  let text = word.example.replace(pattern, (_m, lead: string) => `${lead}${BLANK}`);
  // "a ____" or "an ____" would give the answer away: show "a/an".
  text = text.replace(
    /(^|[^\p{L}\p{N}])(a|an)(\s+)(?=_____)/giu,
    (_m, lead: string, article: string, space: string) => {
      const display = article === article.toUpperCase() ? 'A/an' : 'a/an';
      return `${lead}${display}${space}`;
    },
  );
  return { text, surface: first[2] ?? '' };
}

/** Word-level overlap: "test" and "unit test" could both fill the same blank. */
function overlaps(a: string, b: string): boolean {
  const left = a.toLowerCase().split(/[\s-]+/);
  const right = b.toLowerCase().split(/[\s-]+/);
  const contains = (long: string[], short: string[]) =>
    long.some((_, i) => short.every((token, j) => long[i + j] === token));
  return contains(left, right) || contains(right, left);
}

export function buildClozeQuestion(
  word: Word,
  words: readonly Word[],
  random: () => number,
): ChoiceQuestion | null {
  const blank = maskExample(word);
  if (!blank) return null;
  const visible = blank.text.toLowerCase();
  const wrong = pickWrong(word, words, random, termOf, (candidate) => {
    if (overlaps(candidate.term, word.term)) return false;
    // A distractor that already appears in the sentence would be confusing, not wrong.
    return !new RegExp(termPattern(candidate.term).source, 'iu').test(visible);
  });
  return choose('cloze', word, wrong, termOf, blank.text, random, blank.surface);
}

/* ------------------------------------------------------------------------------------------ */
/* Meaning match and listening                                                                 */
/* ------------------------------------------------------------------------------------------ */

export function buildMeaningQuestion(
  word: Word,
  words: readonly Word[],
  direction: 'term-to-meaning' | 'meaning-to-term',
  random: () => number,
): ChoiceQuestion {
  if (direction === 'term-to-meaning') {
    const wrong = pickWrong(word, words, random, meaningOf);
    return choose('term-to-meaning', word, wrong, meaningOf, word.term, random);
  }
  const wrong = pickWrong(word, words, random, termOf);
  return choose('meaning-to-term', word, wrong, termOf, word.vi, random);
}

/** The prompt of a listening question is empty on purpose: the learner hears the word. */
export function buildListeningQuestion(
  word: Word,
  words: readonly Word[],
  answer: 'term' | 'meaning',
  random: () => number,
): ChoiceQuestion {
  if (answer === 'term') {
    return choose('listen-term', word, pickWrong(word, words, random, termOf), termOf, '', random);
  }
  return choose(
    'listen-meaning',
    word,
    pickWrong(word, words, random, meaningOf),
    meaningOf,
    '',
    random,
  );
}

export function buildSpellingQuestion(word: Word): SpellingQuestion {
  return {
    type: 'spelling',
    kind: 'spelling',
    wordId: word.id,
    meaning: word.vi,
    definition: word.definition,
    term: word.term,
  };
}

/* ------------------------------------------------------------------------------------------ */
/* Sets                                                                                        */
/* ------------------------------------------------------------------------------------------ */

function takeWords(words: readonly Word[], count: number, random: () => number): Word[] {
  return shuffle(words, random).slice(0, Math.max(0, count));
}

/** Words whose example yields a blank (all of the bundled ones; guarded for safety). */
function clozeWords(words: readonly Word[]): Word[] {
  return words.filter((w) => maskExample(w) !== null);
}

export function buildClozeSet(
  words: readonly Word[],
  count: number,
  random: () => number = Math.random,
): ChoiceQuestion[] {
  return takeWords(clozeWords(words), count, random).flatMap((w) => {
    const q = buildClozeQuestion(w, words, random);
    return q ? [q] : [];
  });
}

export function buildSpellingSet(
  words: readonly Word[],
  count: number,
  random: () => number = Math.random,
): SpellingQuestion[] {
  return takeWords(words, count, random).map(buildSpellingQuestion);
}

/** Listening alternates between "pick the written term" and "pick the Vietnamese meaning". */
export function buildListeningSet(
  words: readonly Word[],
  count: number,
  random: () => number = Math.random,
): ChoiceQuestion[] {
  return takeWords(words, count, random).map((w, i) =>
    buildListeningQuestion(w, words, i % 2 === 0 ? 'term' : 'meaning', random),
  );
}

/** Meaning match alternates term -> Vietnamese and Vietnamese -> term. */
export function buildMeaningSet(
  words: readonly Word[],
  count: number,
  random: () => number = Math.random,
): ChoiceQuestion[] {
  return takeWords(words, count, random).map((w, i) =>
    buildMeaningQuestion(w, words, i % 2 === 0 ? 'term-to-meaning' : 'meaning-to-term', random),
  );
}

export const SPEED_ROUND_LENGTH = 20;

type Slot = 'cloze' | 'meaning' | 'listening' | 'spelling' | 'reverse';

/** Builds one question for a slot, falling back to a plain meaning question if a blank is impossible. */
function questionForSlot(
  slot: Slot,
  word: Word,
  words: readonly Word[],
  random: () => number,
  index: number,
): PracticeQuestion {
  switch (slot) {
    case 'cloze':
      return (
        buildClozeQuestion(word, words, random) ??
        buildMeaningQuestion(word, words, 'term-to-meaning', random)
      );
    case 'meaning':
      return buildMeaningQuestion(word, words, 'term-to-meaning', random);
    case 'reverse':
      return buildMeaningQuestion(word, words, 'meaning-to-term', random);
    case 'listening':
      return buildListeningQuestion(word, words, index % 2 === 0 ? 'term' : 'meaning', random);
    case 'spelling':
      return buildSpellingQuestion(word);
  }
}

const SPEED_SLOTS: readonly Slot[] = ['cloze', 'meaning', 'listening', 'reverse', 'spelling'];

/**
 * Speed round: 20 questions rotating through every mode. Without speech the listening slot is
 * replaced by a second blank question.
 */
export function buildSpeedSet(
  words: readonly Word[],
  random: () => number = Math.random,
  options: { speech?: boolean; count?: number } = {},
): PracticeQuestion[] {
  const { speech = true, count = SPEED_ROUND_LENGTH } = options;
  return takeWords(words, count, random).map((word, i) => {
    const slot = SPEED_SLOTS[i % SPEED_SLOTS.length]!;
    return questionForSlot(
      slot === 'listening' && !speech ? 'cloze' : slot,
      word,
      words,
      random,
      i,
    );
  });
}

/* ------------------------------------------------------------------------------------------ */
/* Weak words                                                                                  */
/* ------------------------------------------------------------------------------------------ */

export const WEAK_SET_LENGTH = 10;

/** A studied word is weak when it has lapsed, or its ease has dropped below the starting ease. */
export function isWeak(row: Pick<StudyRow, 'lapses' | 'ease'>): boolean {
  return row.lapses > 0 || row.ease < START_EASE - 1e-9;
}

/**
 * The weakest studied words first: most lapses, then lowest ease, then least recently reviewed.
 * Words never studied are not weak, just new.
 */
export function weakWords(
  words: readonly Word[],
  progress: ReadonlyMap<string, StudyRow & { lastReviewedAt?: number }>,
  limit = WEAK_SET_LENGTH,
): Word[] {
  const scored: { word: Word; row: StudyRow & { lastReviewedAt?: number } }[] = [];
  for (const word of words) {
    const row = progress.get(word.id);
    if (row && isWeak(row)) scored.push({ word, row });
  }
  scored.sort(
    (a, b) =>
      b.row.lapses - a.row.lapses ||
      a.row.ease - b.row.ease ||
      (b.row.lastReviewedAt ?? 0) - (a.row.lastReviewedAt ?? 0),
  );
  return scored.slice(0, Math.max(0, limit)).map((s) => s.word);
}

const WEAK_SLOTS: readonly Slot[] = ['meaning', 'cloze', 'spelling', 'reverse'];

export function buildWeakSet(
  words: readonly Word[],
  progress: ReadonlyMap<string, StudyRow & { lastReviewedAt?: number }>,
  random: () => number = Math.random,
  limit = WEAK_SET_LENGTH,
): PracticeQuestion[] {
  const weak = shuffle(weakWords(words, progress, limit), random);
  return weak.map((word, i) =>
    questionForSlot(WEAK_SLOTS[i % WEAK_SLOTS.length]!, word, words, random, i),
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Spelling checker                                                                            */
/* ------------------------------------------------------------------------------------------ */

/** Case, spaces, hyphens and punctuation are ignored: "Front-End", "front end", "frontend" match. */
export function compactLetters(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}

export type SpellingVerdict = 'correct' | 'empty' | 'wrong-letter' | 'too-short' | 'too-long';

export interface SpellingMark {
  char: string;
  /** `ok`: right so far, `wrong`: the first wrong letter, `rest`: after it, `separator`: space/hyphen. */
  state: 'ok' | 'wrong' | 'rest' | 'separator';
}

export interface SpellingResult {
  verdict: SpellingVerdict;
  correct: boolean;
  /** 1-based position of the first wrong letter (counting letters only), or null. */
  firstWrong: number | null;
  /** How many letters the term has. */
  letters: number;
  /** The typed text, marked up letter by letter. */
  marks: SpellingMark[];
}

export function checkSpelling(input: string, term: string): SpellingResult {
  const expected = compactLetters(term);
  const typed = input.trim().replace(/\s+/g, ' ');
  const marks: SpellingMark[] = [];
  let position = 0;
  let firstWrong: number | null = null;
  for (const char of typed) {
    if (!/[\p{L}\p{N}]/u.test(char)) {
      marks.push({ char, state: 'separator' });
      continue;
    }
    if (firstWrong !== null) {
      marks.push({ char, state: 'rest' });
    } else if (char.toLowerCase() === expected[position]) {
      marks.push({ char, state: 'ok' });
    } else {
      firstWrong = position + 1;
      marks.push({ char, state: 'wrong' });
    }
    position++;
  }
  const typedLetters = compactLetters(typed).length;
  let verdict: SpellingVerdict;
  if (typedLetters === 0) verdict = 'empty';
  else if (compactLetters(typed) === expected) verdict = 'correct';
  else if (firstWrong === expected.length + 1) verdict = 'too-long';
  else if (firstWrong !== null) verdict = 'wrong-letter';
  else verdict = 'too-short';
  return {
    verdict,
    correct: verdict === 'correct',
    firstWrong,
    letters: expected.length,
    marks,
  };
}

/* ------------------------------------------------------------------------------------------ */
/* Scoring                                                                                     */
/* ------------------------------------------------------------------------------------------ */

/** Longest run of consecutive right answers. */
export function longestStreak(results: readonly boolean[]): number {
  let best = 0;
  let run = 0;
  for (const ok of results) {
    run = ok ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}
