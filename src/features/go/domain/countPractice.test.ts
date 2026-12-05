import { describe, expect, it } from 'vitest';
import { BLACK, EMPTY, WHITE } from './board';
import {
  COUNT_POSITIONS,
  answerOptions,
  countBoard,
  isRightAnswer,
  nextCountPosition,
  solveCount,
} from './countPractice';
import { DEFAULT_KOMI } from './handicap';
import { areaScore } from './scoring';

describe('count-the-score positions', () => {
  it('has unique ids and at least one 7x7 and one 9x9 position', () => {
    const ids = COUNT_POSITIONS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(COUNT_POSITIONS.some((p) => p.rows.length === 7)).toBe(true);
    expect(COUNT_POSITIONS.some((p) => p.rows.length === 9)).toBe(true);
  });

  it.each(COUNT_POSITIONS.map((p) => [p.id, p] as const))(
    '%s: hand count equals the scoring module, no dead stones, no draw',
    (_id, position) => {
      const board = countBoard(position);
      const size = board.size;
      expect(position.rows).toHaveLength(size);
      const score = areaScore(board, position.komi);
      expect(score.black).toBe(position.black);
      expect(score.white).toBe(position.white);
      expect(score.margin).not.toBe(0);
      // a settled position: every stone has a liberty and no group is in atari
      for (let p = 0; p < board.cells.length; p++) {
        if (board.cells[p] !== EMPTY) expect(board.libertyCount(p)).toBeGreaterThan(1);
      }
      // both colours are on the board and the neutral points are few
      expect(score.blackStones).toBeGreaterThan(0);
      expect(score.whiteStones).toBeGreaterThan(0);
      expect(score.neutral).toBeLessThanOrEqual(7);
      // the totals add up to the whole board
      expect(score.black + score.white + score.neutral).toBe(size * size);
    },
  );

  it('uses the komi of the app: 6.5 for an even game, 0.5 for a handicap game', () => {
    expect(COUNT_POSITIONS.filter((p) => p.komi === DEFAULT_KOMI).length).toBeGreaterThan(5);
    expect(COUNT_POSITIONS.some((p) => p.komi === 0.5)).toBe(true);
    for (const p of COUNT_POSITIONS) expect([6.5, 0.5]).toContain(p.komi);
  });

  it('the same board can flip the winner with the komi', () => {
    const even = COUNT_POSITIONS.find((p) => p.id === 'seven-straight');
    const handicap = COUNT_POSITIONS.find((p) => p.id === 'seven-handicap');
    if (!even || !handicap) throw new Error('missing');
    expect(solveCount(even)).toMatchObject({ winner: 'black', margin: 0.5 });
    expect(solveCount(handicap)).toMatchObject({ winner: 'black', margin: 6.5 });
    // and a position where the komi turns Black's lead into a White win
    const step = COUNT_POSITIONS.find((p) => p.id === 'seven-step');
    if (!step) throw new Error('missing');
    expect(step.black).toBeGreaterThan(step.white);
    expect(solveCount(step)).toMatchObject({ winner: 'white', margin: 5.5 });
  });
});

describe('answers', () => {
  it.each(COUNT_POSITIONS.map((p) => [p.id, p] as const))(
    '%s: four distinct options, exactly one is right, and it matches the scoring module',
    (_id, position) => {
      const options = answerOptions(position);
      expect(options).toHaveLength(4);
      const keys = options.map((o) => `${o.winner}:${o.margin}`);
      expect(new Set(keys).size).toBe(4);
      const right = options.filter((o) => isRightAnswer(position, o));
      expect(right).toHaveLength(1);
      const solved = solveCount(position);
      expect(right[0]).toEqual({ winner: solved.winner, margin: solved.margin });
      // nothing is offered with a zero or negative margin
      for (const o of options) expect(o.margin).toBeGreaterThan(0);
    },
  );

  it('the option set contains the "forgot the komi" slip when it differs', () => {
    const step = COUNT_POSITIONS.find((p) => p.id === 'seven-step');
    if (!step) throw new Error('missing');
    const options = answerOptions(step);
    // without komi Black wins by 1
    expect(options).toContainEqual({ winner: 'black', margin: 1 });
  });

  it('the right answer is not always in the same place', () => {
    const places = new Set(
      COUNT_POSITIONS.map((p) => answerOptions(p).findIndex((o) => isRightAnswer(p, o))),
    );
    expect(places.size).toBeGreaterThan(1);
  });

  it('picks the first unsolved position, then rotates', () => {
    const first = COUNT_POSITIONS[0];
    const second = COUNT_POSITIONS[1];
    if (!first || !second) throw new Error('missing');
    expect(nextCountPosition(new Set()).id).toBe(first.id);
    expect(nextCountPosition(new Set([first.id])).id).toBe(second.id);
    expect(nextCountPosition(new Set(), first.id).id).toBe(second.id);
    const all = new Set(COUNT_POSITIONS.map((p) => p.id));
    expect(nextCountPosition(all, first.id).id).toBe(second.id);
    // the winner of an unsolved board is never read from the data
    expect([BLACK, WHITE]).toContain(areaScore(countBoard(first), first.komi).winner);
  });
});
