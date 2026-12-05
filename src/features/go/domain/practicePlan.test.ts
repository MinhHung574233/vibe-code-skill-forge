import { describe, expect, it } from 'vitest';
import { ALL_EXERCISES, LESSONS } from './course';
import {
  CAPTURE_LADDER,
  COUNT_GOAL,
  TSUMEGO_IN_ORDER,
  captureWinsBySize,
  captureWinsTotal,
  nextUnsolvedProblem,
  solvedAmong,
  suggestNext,
  type PracticeData,
} from './practicePlan';
import { TSUMEGO_PROBLEMS } from './tsumego';

const allDone = new Set(ALL_EXERCISES.map((e) => e.id));
const everyLadderRungWon = Object.fromEntries(
  CAPTURE_LADDER.map((r) => [`${r.size}-${r.target}`, { won: 1, lost: 0 }]),
);
const base: PracticeData = {
  learnDone: allDone,
  capture: everyLadderRungWon,
  countSolved: COUNT_GOAL,
  tsumegoSolved: new Set(),
};

describe('Today’s practice: one next step from the learner’s data', () => {
  it('starts with the first lesson step', () => {
    expect(suggestNext({ ...base, learnDone: new Set(), capture: {}, countSolved: 0 })).toEqual({
      kind: 'lesson',
      lessonId: LESSONS[0]?.id,
      index: 0,
    });
  });

  it('continues the course where it was left', () => {
    const first = LESSONS[0];
    const second = LESSONS[1];
    if (!first || !second) throw new Error('lessons');
    const done = new Set([...first.exercises.map((e) => e.id), second.exercises[0]?.id ?? '']);
    expect(suggestNext({ ...base, learnDone: done })).toEqual({
      kind: 'lesson',
      lessonId: second.id,
      index: 1,
    });
  });

  it('after the course, walks up the Capture Go ladder', () => {
    expect(suggestNext({ ...base, capture: {} })).toEqual({ kind: 'capture', size: 5, target: 1 });
    expect(
      suggestNext({ ...base, capture: { '5-1': { won: 2, lost: 0 }, '5-3': { won: 0, lost: 4 } } }),
    ).toEqual({ kind: 'capture', size: 5, target: 3 });
    expect(
      suggestNext({
        ...base,
        capture: { ...everyLadderRungWon, '7-3': { won: 0, lost: 1 } },
      }),
    ).toEqual({ kind: 'capture', size: 7, target: 3 });
  });

  it('then asks for a few counted positions, then the next unsolved tsumego, then a game', () => {
    expect(suggestNext({ ...base, countSolved: 1 })).toEqual({ kind: 'count' });
    const first = TSUMEGO_IN_ORDER[0];
    const second = TSUMEGO_IN_ORDER[1];
    if (!first || !second) throw new Error('problems');
    expect(suggestNext(base)).toEqual({ kind: 'tsumego', problemId: first.id });
    expect(suggestNext({ ...base, tsumegoSolved: new Set([first.id]) })).toEqual({
      kind: 'tsumego',
      problemId: second.id,
    });
    expect(
      suggestNext({ ...base, tsumegoSolved: new Set(TSUMEGO_PROBLEMS.map((p) => p.id)) }),
    ).toEqual({ kind: 'game' });
  });
});

describe('tsumego helpers and capture totals', () => {
  it('follows the list order and counts solved problems', () => {
    expect(TSUMEGO_IN_ORDER).toHaveLength(TSUMEGO_PROBLEMS.length);
    expect(nextUnsolvedProblem(new Set())?.id).toBe(TSUMEGO_IN_ORDER[0]?.id);
    expect(nextUnsolvedProblem(new Set(TSUMEGO_PROBLEMS.map((p) => p.id)))).toBeNull();
    const firstTwo = TSUMEGO_IN_ORDER.slice(0, 2);
    expect(solvedAmong(TSUMEGO_PROBLEMS, new Set(firstTwo.map((p) => p.id)))).toBe(2);
    // the list order is by difficulty, so the first unsolved is never harder than a later one
    for (let i = 1; i < TSUMEGO_IN_ORDER.length; i++) {
      expect(TSUMEGO_IN_ORDER[i]?.difficulty).toBeGreaterThanOrEqual(
        TSUMEGO_IN_ORDER[i - 1]?.difficulty ?? 0,
      );
    }
  });

  it('adds up games won per board size over every target', () => {
    const record = {
      '5-1': { won: 2, lost: 1 },
      '5-3': { won: 1, lost: 0 },
      '7-1': { won: 4, lost: 0 },
    };
    expect(captureWinsBySize(record)).toEqual({ 5: 3, 7: 4 });
    expect(captureWinsTotal(record)).toBe(7);
    expect(captureWinsTotal({})).toBe(0);
  });
});
