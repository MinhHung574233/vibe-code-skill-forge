import { CAPTURE_SIZES, CAPTURE_TARGETS, type CaptureSize, type CaptureTarget } from './captureGo';
import { LESSONS, nextExercise, TOTAL_STEPS } from './course';
import { PROBLEMS_BY_DIFFICULTY, TSUMEGO_PROBLEMS } from './tsumego';
import type { TsumegoProblem } from './tsumegoTypes';

/** Capture Go results per setting, keyed `${size}-${target}`. */
export type CaptureRecord = Readonly<Record<string, { won: number; lost: number }>>;

export const captureKey = (size: CaptureSize, target: CaptureTarget): string => `${size}-${target}`;

/** The order a beginner meets the settings: small and quick first. */
export const CAPTURE_LADDER: readonly { size: CaptureSize; target: CaptureTarget }[] =
  CAPTURE_SIZES.flatMap((size) => CAPTURE_TARGETS.map((target) => ({ size, target })));

/** Games won, summed over all targets, per board size. */
export function captureWinsBySize(record: CaptureRecord): Record<CaptureSize, number> {
  const out = { 5: 0, 7: 0 } as Record<CaptureSize, number>;
  for (const size of CAPTURE_SIZES) {
    for (const target of CAPTURE_TARGETS) out[size] += record[captureKey(size, target)]?.won ?? 0;
  }
  return out;
}

export const captureWinsTotal = (record: CaptureRecord): number => {
  const by = captureWinsBySize(record);
  return by[5] + by[7];
};

/** Tsumego problems in the order the list shows them (level 1 first). */
export const TSUMEGO_IN_ORDER: readonly TsumegoProblem[] = PROBLEMS_BY_DIFFICULTY.flatMap(
  (g) => g.problems,
);

/** The first problem on the list that is not solved yet (`null` when all are). */
export function nextUnsolvedProblem(solved: ReadonlySet<string>): TsumegoProblem | null {
  return TSUMEGO_IN_ORDER.find((p) => !solved.has(p.id)) ?? null;
}

/** How many of the given problems are solved. */
export const solvedAmong = (problems: readonly TsumegoProblem[], solved: ReadonlySet<string>) =>
  problems.filter((p) => solved.has(p.id)).length;

export interface PracticeData {
  /** Ids of the lesson exercises done. */
  learnDone: ReadonlySet<string>;
  capture: CaptureRecord;
  /** Count-the-score positions answered right at least once. */
  countSolved: number;
  /** Ids of the tsumego problems solved. */
  tsumegoSolved: ReadonlySet<string>;
}

export type Suggestion =
  | { kind: 'lesson'; lessonId: string; index: number }
  | { kind: 'capture'; size: CaptureSize; target: CaptureTarget }
  | { kind: 'count' }
  | { kind: 'tsumego'; problemId: string }
  | { kind: 'game' };

/** Right answers in "Count the score" before the plan moves on to the next kind of practice. */
export const COUNT_GOAL = 3;

/**
 * ONE next step for the learner, chosen from what they have done: finish the course first, then
 * win each Capture Go setting once, then learn to count, then solve the tsumego, and after that
 * simply play a game.
 */
export function suggestNext(data: PracticeData): Suggestion {
  const lesson = nextExercise(data.learnDone);
  if (lesson) return { kind: 'lesson', lessonId: lesson.lesson.id, index: lesson.index };
  const rung = CAPTURE_LADDER.find(
    (r) => (data.capture[captureKey(r.size, r.target)]?.won ?? 0) === 0,
  );
  if (rung) return { kind: 'capture', size: rung.size, target: rung.target };
  if (data.countSolved < COUNT_GOAL) return { kind: 'count' };
  const problem = nextUnsolvedProblem(data.tsumegoSolved);
  if (problem) return { kind: 'tsumego', problemId: problem.id };
  return { kind: 'game' };
}

export const COURSE_STEPS = TOTAL_STEPS;
export const COURSE_LESSONS = LESSONS.length;
export const TSUMEGO_TOTAL = TSUMEGO_PROBLEMS.length;
