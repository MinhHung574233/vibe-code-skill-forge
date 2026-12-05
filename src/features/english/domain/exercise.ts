import { shuffle } from './quiz';

/**
 * A multiple-choice exercise that is not tied to one vocabulary word: grammar, reading, word
 * usage, and the mixed test. Every question explains its answer, in English; the Vietnamese
 * version of that explanation (and of the prompt, when there is one) lives in the Vietnamese
 * dictionary keyed by the exact English text and is shown after the learner has answered.
 */
export interface ExerciseQuestion {
  /** Stable id, unique within its source (used for keys and for "missed" lists). */
  id: string;
  /** Kind shown as a small label, e.g. "Grammar". Already English source text. */
  kind: string;
  /** What to do, e.g. "Choose the correct sentence." */
  instruction: string;
  /** Reading questions: the text to read. Shown above the prompt. */
  passage?: string;
  /** The question or sentence itself. */
  prompt: string;
  options: readonly string[];
  correct: number;
  /** Why the answer is right (and why the common mistake is wrong). */
  explanation: string;
}

/** Shuffles the options of a question and keeps `correct` pointing at the right one. */
export function withShuffledOptions(
  question: Omit<ExerciseQuestion, 'correct'> & { answer: string },
  random: () => number,
): ExerciseQuestion {
  const { answer, ...rest } = question;
  const options = shuffle(rest.options, random);
  return { ...rest, options, correct: options.indexOf(answer) };
}

/** Structural checks shared by every content test: returns a list of problems (empty = fine). */
export function exerciseProblems(questions: readonly ExerciseQuestion[]): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const q of questions) {
    if (ids.has(q.id)) problems.push(`${q.id}: duplicate id`);
    ids.add(q.id);
    if (q.options.length < 2) problems.push(`${q.id}: needs at least two options`);
    if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length)
      problems.push(`${q.id}: duplicate options`);
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.options.length)
      problems.push(`${q.id}: correct index out of range`);
    if (q.prompt.trim().length < 3) problems.push(`${q.id}: empty prompt`);
    if (q.explanation.trim().length < 15) problems.push(`${q.id}: explanation too short`);
  }
  return problems;
}
