import { withShuffledOptions, type ExerciseQuestion } from './exercise';
import { buildClozeQuestion, buildMeaningQuestion, maskExample } from './practice';
import { shuffle } from './quiz';
import type { Word } from './vocabulary';

/**
 * The mixed English test: vocabulary, word usage, grammar and a short reading, 30 questions in
 * all, with a rough level estimate (A2 to C1) and a breakdown by skill. There is no clock. The
 * grammar, usage and reading questions come from their own builders, passed in so this file stays
 * pure and testable.
 */

export interface TestParts {
  grammar: (count: number, random: () => number) => ExerciseQuestion[];
  usage: (count: number, random: () => number) => ExerciseQuestion[];
  /** One short passage and its questions. */
  reading: (random: () => number) => ExerciseQuestion[];
}

export const TEST_PLAN = { vocabulary: 10, usage: 8, grammar: 8 } as const;

export type Skill = 'Vocabulary' | 'Word usage' | 'Grammar' | 'Reading';
export const SKILLS: readonly Skill[] = ['Vocabulary', 'Word usage', 'Grammar', 'Reading'];

/** Which skill a question trains, from the kind label its builder gave it. */
export function skillOf(question: Pick<ExerciseQuestion, 'kind'>): Skill {
  if (question.kind === 'Vocabulary') return 'Vocabulary';
  if (question.kind === 'Grammar') return 'Grammar';
  if (question.kind === 'Reading') return 'Reading';
  return 'Word usage';
}

/** Vocabulary questions in three styles, as exercise questions that explain with the definition. */
export function buildVocabularyPart(
  words: readonly Word[],
  count: number,
  random: () => number,
): ExerciseQuestion[] {
  const out: ExerciseQuestion[] = [];
  const pool = shuffle(words, random);
  for (const word of pool) {
    if (out.length >= count) break;
    const style = out.length % 3;
    if (style === 0) {
      const wrong = shuffle(
        words.filter((w) => w.id !== word.id && w.topic === word.topic && w.pos === word.pos),
        random,
      )
        .slice(0, 3)
        .map((w) => w.term);
      if (wrong.length < 3) continue;
      out.push(
        withShuffledOptions(
          {
            id: `test-def-${word.id}`,
            kind: 'Vocabulary',
            instruction: 'Choose the term that matches this definition.',
            prompt: word.definition,
            options: [word.term, ...wrong],
            answer: word.term,
            explanation: word.example,
          },
          random,
        ),
      );
    } else if (style === 1) {
      if (!maskExample(word)) continue;
      const q = buildClozeQuestion(word, words, random);
      if (!q) continue;
      out.push({
        id: `test-cloze-${word.id}`,
        kind: 'Vocabulary',
        instruction: 'Choose the word that fits the blank.',
        prompt: q.prompt,
        options: q.options,
        correct: q.correct,
        explanation: word.definition,
      });
    } else {
      const q = buildMeaningQuestion(word, words, 'term-to-meaning', random);
      out.push({
        id: `test-mean-${word.id}`,
        kind: 'Vocabulary',
        instruction: 'Choose the Vietnamese meaning of this word.',
        prompt: q.prompt,
        options: q.options,
        correct: q.correct,
        explanation: word.definition,
      });
    }
  }
  return out;
}

export function buildEnglishTest(
  words: readonly Word[],
  parts: TestParts,
  random: () => number = Math.random,
): ExerciseQuestion[] {
  return [
    ...buildVocabularyPart(words, TEST_PLAN.vocabulary, random),
    ...parts.usage(TEST_PLAN.usage, random),
    ...parts.grammar(TEST_PLAN.grammar, random),
    ...parts.reading(random),
  ];
}

export type LevelCode = 'A2' | 'B1' | 'B2' | 'C1';

export interface LevelEstimate {
  code: LevelCode;
  /** English label; translated where shown. */
  label: string;
  percent: number;
}

/** A rough estimate from the share of right answers. It is a guide, not an exam result. */
export function estimateLevel(correct: number, total: number): LevelEstimate {
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  if (percent >= 80) return { code: 'C1', label: 'Advanced', percent };
  if (percent >= 60) return { code: 'B2', label: 'Upper intermediate', percent };
  if (percent >= 40) return { code: 'B1', label: 'Intermediate', percent };
  return { code: 'A2', label: 'Elementary', percent };
}

export interface SkillScore {
  skill: Skill;
  correct: number;
  total: number;
}

export function skillBreakdown(
  results: readonly boolean[],
  questions: readonly Pick<ExerciseQuestion, 'kind'>[],
): SkillScore[] {
  return SKILLS.flatMap((skill) => {
    let correct = 0;
    let total = 0;
    questions.forEach((q, i) => {
      if (skillOf(q) !== skill || results[i] === undefined) return;
      total += 1;
      if (results[i]) correct += 1;
    });
    return total === 0 ? [] : [{ skill, correct, total }];
  });
}

/** The weakest skill (lowest share right, ties go to the earlier skill), if any were tested. */
export function weakestSkill(scores: readonly SkillScore[]): Skill | null {
  let worst: SkillScore | null = null;
  for (const s of scores) {
    if (!worst || s.correct / s.total < worst.correct / worst.total) worst = s;
  }
  return worst?.skill ?? null;
}
