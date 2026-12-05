import { withShuffledOptions, type ExerciseQuestion } from './exercise';
import { shuffle } from './quiz';
import {
  COLLOCATIONS,
  ODD_GROUPS,
  SYNONYMS,
  USAGE_INSTRUCTION,
  USAGE_KIND,
  WORD_FORMS,
  collocationExplanation,
  collocationPrompt,
  oddExplanation,
  oddPrompt,
  oppositeExplanation,
  oppositePrompt,
  synonymExplanation,
  synonymPrompt,
  wordFormExplanation,
  type SynonymEntry,
} from './usageData';

type Random = () => number;

const slug = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/* ----------------------------------------------------------------------------------------- */
/* Synonyms and opposites                                                                     */
/* ----------------------------------------------------------------------------------------- */

/**
 * Words that share a meaning family: an entry's word, synonym, opposite and `near` words, joined
 * across entries when they share a string. A wrong option never comes from the family of the word
 * being asked, so it is never a second right answer.
 */
const family = (() => {
  const parent = new Map<string, string>();
  const find = (x: string): string => {
    let root = parent.get(x) ?? x;
    while ((parent.get(root) ?? root) !== root) root = parent.get(root) ?? root;
    parent.set(x, root);
    return root;
  };
  const union = (a: string, b: string): void => {
    parent.set(find(a), find(b));
  };
  for (const e of SYNONYMS) {
    const members = [e.word, e.synonym, ...(e.opposite ? [e.opposite] : []), ...e.near];
    for (const m of members) union(e.word, m);
  }
  return find;
})();

function sameFamily(a: string, b: string): boolean {
  return family(a) === family(b);
}

/** Three wrong options: words of the same kind taken from other entries, outside the family. */
function distractors(
  entry: SynonymEntry,
  pick: (other: SynonymEntry) => string | undefined,
  random: Random,
): string[] {
  const usable = (candidate: string | undefined): candidate is string =>
    candidate !== undefined &&
    candidate !== entry.word &&
    candidate !== entry.synonym &&
    candidate !== entry.opposite &&
    !sameFamily(candidate, entry.word);
  const others = SYNONYMS.filter((o) => o.word !== entry.word);
  const sameKind = others.filter((o) => o.pos === entry.pos);
  const primary = [...new Set(sameKind.map(pick).filter(usable))];
  // Few opposites exist for some kinds: fall back to synonyms, then to other kinds of word.
  const secondary = [
    ...new Set(
      [
        ...sameKind.map((o) => o.synonym),
        ...others.map(pick),
        ...others.map((o) => o.synonym),
      ].filter(usable),
    ),
  ].filter((c) => !primary.includes(c));
  return [...shuffle(primary, random), ...shuffle(secondary, random)].slice(0, 3);
}

function synonymQuestion(entry: SynonymEntry, random: Random): ExerciseQuestion {
  return withShuffledOptions(
    {
      id: `syn-${slug(entry.word)}`,
      kind: USAGE_KIND.synonyms,
      instruction: USAGE_INSTRUCTION.synonym,
      prompt: synonymPrompt(entry),
      options: [entry.synonym, ...distractors(entry, (o) => o.synonym, random)],
      answer: entry.synonym,
      explanation: synonymExplanation(entry),
    },
    random,
  );
}

function oppositeQuestion(entry: SynonymEntry, random: Random): ExerciseQuestion {
  const answer = entry.opposite ?? '';
  return withShuffledOptions(
    {
      id: `opp-${slug(entry.word)}`,
      kind: USAGE_KIND.synonyms,
      instruction: USAGE_INSTRUCTION.opposite,
      prompt: oppositePrompt(entry),
      options: [answer, ...distractors(entry, (o) => o.opposite, random)],
      answer,
      explanation: oppositeExplanation(entry),
    },
    random,
  );
}

/** Every synonym question and every opposite question (used by the tests). */
export function allSynonymQuestions(random: Random = Math.random): ExerciseQuestion[] {
  return SYNONYMS.flatMap((e) =>
    e.opposite
      ? [synonymQuestion(e, random), oppositeQuestion(e, random)]
      : [synonymQuestion(e, random)],
  );
}

/** A set of synonym and opposite questions: each word at most once. */
export function buildSynonymSet(count: number, random: Random = Math.random): ExerciseQuestion[] {
  const out: ExerciseQuestion[] = [];
  for (const entry of shuffle(SYNONYMS, random)) {
    if (out.length >= count) break;
    const opposite = entry.opposite !== undefined && random() < 0.4;
    out.push(opposite ? oppositeQuestion(entry, random) : synonymQuestion(entry, random));
  }
  return out;
}

/* ----------------------------------------------------------------------------------------- */
/* Word forms                                                                                 */
/* ----------------------------------------------------------------------------------------- */

/** Every word-form question (used by the tests). */
export function allWordFormQuestions(random: Random = Math.random): ExerciseQuestion[] {
  return WORD_FORMS.map((item) =>
    withShuffledOptions(
      {
        id: `wf-${slug(item.forms[0] ?? item.answer)}`,
        kind: USAGE_KIND.wordForms,
        instruction: USAGE_INSTRUCTION.wordForm,
        prompt: item.sentence,
        options: item.forms,
        answer: item.answer,
        explanation: wordFormExplanation(item),
      },
      random,
    ),
  );
}

export function buildWordFormSet(count: number, random: Random = Math.random): ExerciseQuestion[] {
  return shuffle(allWordFormQuestions(random), random).slice(0, count);
}

/* ----------------------------------------------------------------------------------------- */
/* Collocations                                                                               */
/* ----------------------------------------------------------------------------------------- */

/** Every collocation question (used by the tests). */
export function allCollocationQuestions(random: Random = Math.random): ExerciseQuestion[] {
  return COLLOCATIONS.map((item) =>
    withShuffledOptions(
      {
        id: `col-${slug(item.phrase)}`,
        kind: USAGE_KIND.collocations,
        instruction: USAGE_INSTRUCTION.collocation,
        prompt: collocationPrompt(item),
        options: [item.answer, ...item.wrong],
        answer: item.answer,
        explanation: collocationExplanation(item),
      },
      random,
    ),
  );
}

export function buildCollocationSet(
  count: number,
  random: Random = Math.random,
): ExerciseQuestion[] {
  return shuffle(allCollocationQuestions(random), random).slice(0, count);
}

/* ----------------------------------------------------------------------------------------- */
/* Odd one out                                                                                */
/* ----------------------------------------------------------------------------------------- */

/** Every odd-one-out question (used by the tests). */
export function allOddOneOutQuestions(random: Random = Math.random): ExerciseQuestion[] {
  return ODD_GROUPS.map((group) =>
    withShuffledOptions(
      {
        id: `odd-${slug([...group.same, group.odd].sort().join('-'))}`,
        kind: USAGE_KIND.oddOneOut,
        instruction: USAGE_INSTRUCTION.oddOneOut,
        prompt: oddPrompt(group),
        options: [...group.same, group.odd],
        answer: group.odd,
        explanation: oddExplanation(group),
      },
      random,
    ),
  );
}

export function buildOddOneOutSet(count: number, random: Random = Math.random): ExerciseQuestion[] {
  return shuffle(allOddOneOutQuestions(random), random).slice(0, count);
}

/* ----------------------------------------------------------------------------------------- */
/* Mixed                                                                                      */
/* ----------------------------------------------------------------------------------------- */

/** About `count` questions with the four kinds mixed evenly, in random order. */
export function buildUsageMix(count: number, random: Random = Math.random): ExerciseQuestion[] {
  const builders = [buildSynonymSet, buildWordFormSet, buildCollocationSet, buildOddOneOutSet];
  const base = Math.floor(count / builders.length);
  const extra = count - base * builders.length;
  // The kinds that get one extra question are chosen at random.
  const lucky = new Set(shuffle([0, 1, 2, 3], random).slice(0, extra));
  const questions = builders.flatMap((build, i) => build(base + (lucky.has(i) ? 1 : 0), random));
  return shuffle(questions, random);
}
