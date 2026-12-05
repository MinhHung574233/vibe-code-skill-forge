import { withShuffledOptions, type ExerciseQuestion } from './exercise';
import {
  READING_PASSAGES,
  type ReadingLevel,
  type ReadingPassage,
  type ReadingQuestionSource,
} from './readingPassages';

export { READING_PASSAGES };
export type { ReadingLevel, ReadingPassage, ReadingQuestionSource };
export type { ReadingQuestionType } from './readingPassages';

/** Paragraphs of a passage are joined with a blank line; the runner splits them again. */
export const PARAGRAPH_BREAK = '\n\n';

/** Reading speed used for the "minutes" estimate. */
const WORDS_PER_MINUTE = 120;

const KIND = 'Reading';
const INSTRUCTION_CHOICE = 'Read the text, then choose the best answer.';
const INSTRUCTION_TFNG = 'Read the text: is the statement true, false or not given?';

export function passageText(passage: ReadingPassage): string {
  return passage.paragraphs.join(PARAGRAPH_BREAK);
}

export function passageWordCount(passage: ReadingPassage): number {
  return passageText(passage).split(/\s+/).filter(Boolean).length;
}

/** Minutes to read a passage at 120 words a minute, rounded up, never below one. */
export function readingMinutes(passage: ReadingPassage): number {
  return Math.max(1, Math.ceil(passageWordCount(passage) / WORDS_PER_MINUTE));
}

export function findPassage(passageId: string): ReadingPassage | undefined {
  return READING_PASSAGES.find((p) => p.id === passageId);
}

function toQuestion(
  passage: ReadingPassage,
  source: ReadingQuestionSource,
  index: number,
  random: () => number,
): ExerciseQuestion {
  const base = {
    id: `${passage.id}-${index + 1}`,
    kind: KIND,
    passage: passageText(passage),
    prompt: source.prompt,
    explanation: source.explanation,
  };
  if (source.type === 'tfng') {
    // True / False / Not given keep their fixed, familiar order.
    return {
      ...base,
      instruction: INSTRUCTION_TFNG,
      options: source.options,
      correct: source.options.indexOf(source.answer),
    };
  }
  return withShuffledOptions(
    {
      ...base,
      instruction: INSTRUCTION_CHOICE,
      options: source.options,
      answer: source.answer,
    },
    random,
  );
}

/** The four questions of one passage, each carrying the full text. Unknown id: no questions. */
export function readingQuestions(
  passageId: string,
  random: () => number = Math.random,
): ExerciseQuestion[] {
  const passage = findPassage(passageId);
  if (!passage) return [];
  return passage.questions.map((q, i) => toQuestion(passage, q, i, random));
}

/** Medium texts come up twice as often as the others. */
const LEVEL_WEIGHT: Record<ReadingLevel, number> = { A2: 1, B1: 2, B2: 1 };

/** One random passage, leaning towards B1. */
export function pickPassage(random: () => number = Math.random): ReadingPassage {
  const total = READING_PASSAGES.reduce((sum, p) => sum + LEVEL_WEIGHT[p.level], 0);
  let roll = random() * total;
  for (const passage of READING_PASSAGES) {
    roll -= LEVEL_WEIGHT[passage.level];
    if (roll < 0) return passage;
  }
  return READING_PASSAGES[READING_PASSAGES.length - 1] as ReadingPassage;
}

/** A reading section for a mixed test: one random passage (B1-leaning) with its four questions. */
export function buildReadingTest(random: () => number = Math.random): ExerciseQuestion[] {
  return readingQuestions(pickPassage(random).id, random);
}
