import type { Question } from '@/features/learning/domain/learning';

/**
 * The Rubik course contract. Course content is typed data; the screens render it. Strings are
 * English (the source language) and are translated at render time with `t(text)`.
 */
export type CourseLevel = 'newbie' | 'beginner' | 'intermediate' | 'advanced';

export type CourseBlock =
  | { kind: 'p'; text: string }
  | { kind: 'tip'; text: string }
  | { kind: 'list'; items: readonly string[] }
  /**
   * A cube picture the learner can play with: the cube starts as the solved cube with `setup`
   * applied (e.g. the inverse of an algorithm, to show the case it solves); `alg`, when given, is
   * played step by step with the current move highlighted. `view` picks a flat net or a 3D look.
   */
  | { kind: 'cube'; setup: string; alg?: string; caption: string; view?: 'net' | 'iso' }
  /** A move sequence shown as tappable chips; tapping a chip explains that symbol in words. */
  | { kind: 'moves'; moves: string; caption?: string }
  /**
   * The learner must reach a state with the lab; `goal` is a predicate id (see lab/goals). The
   * optional `solution` is a move sequence that reaches the goal; when present the learner can
   * ask to see it, and tests replay it.
   */
  | { kind: 'try'; setup: string; goal: string; prompt: string; hint?: string; solution?: string };

export interface Chapter {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  level: CourseLevel;
  blocks: readonly CourseBlock[];
  /** Exactly three questions, built with `question()` from the shared learning domain. */
  quiz: readonly Question[];
}
