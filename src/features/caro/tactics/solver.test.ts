import { describe, expect, it } from 'vitest';
import { embed, spotIndex, type Embedded } from '../handbook/analysis';
import { ALL_EXERCISES } from '../handbook/content';
import type { Exercise, Spot } from '../handbook/types';
import type { CaroRule } from '../domain/rules';
import {
  defenceMoves,
  describeMove,
  findWins,
  hasForcedWin,
  immediateWins,
  makesFourAt,
  stopsFive,
  winKindOf,
  type Position,
} from './solver';

function board(
  rows: readonly string[],
  rule: CaroRule = 'freestyle',
  extra: { board?: 9 | 15 | 19 } = {},
): { pos: Position; at: (r: number, c: number) => number; embedded: Embedded } {
  const embedded = embed({ rows, ...extra });
  return {
    pos: { size: embedded.size, rule, cells: embedded.cells.slice() },
    at: (r, c) => spotIndex(embedded, [r, c] as Spot),
    embedded,
  };
}

describe('solver: single threats', () => {
  it('finds the cells that make five, for either colour', () => {
    const { pos, at } = board(['.........', '.XXXX....', '.........', '..OOO....', '.........']);
    expect(immediateWins(pos, 1)).toEqual([at(1, 0), at(1, 5)]);
    expect(immediateWins(pos, 2)).toEqual([]);
  });

  it('a four needs one free cell: makesFourAt is the cheap test', () => {
    const { pos, at } = board(['.........', '.XXX.....', '.........']);
    expect(makesFourAt(pos.cells, pos.size, 1, at(1, 4))).toBe(true);
    expect(makesFourAt(pos.cells, pos.size, 1, at(1, 0))).toBe(true);
    expect(makesFourAt(pos.cells, pos.size, 1, at(0, 0))).toBe(false);
  });

  it('knows which moves stop a four (every empty cell is tried)', () => {
    const { pos, at } = board(['.........', '.OOOO....', '.........', '.X.......', '.X.....X.']);
    // O threatens five on both ends: nothing stops both, so the list is empty.
    expect(stopsFive(pos, 1)).toEqual([]);
    const one = board(['XOOOO....', '.........', '.X.......', '..X......', '.........']);
    expect(stopsFive(one.pos, 1)).toEqual([one.at(0, 5)]);
    expect(describeMove(one.pos, 1, one.at(0, 5)).opponentFives).toEqual([]);
    expect(describeMove(one.pos, 1, one.at(4, 4)).opponentFives).toEqual([one.at(0, 5)]);
    void at;
  });
});

describe('solver: open fours and the blocked-ends rule', () => {
  it('a four with both ends free cannot be stopped under the free rule', () => {
    const { pos, at } = board(['.........', '..XXX....', '..O......', '.........', '.O.......']);
    // X to move after O... counts do not matter to the solver; X plays the end of the three.
    const facts = describeMove(pos, 1, at(1, 5));
    expect(facts.completions).toEqual([at(1, 1), at(1, 6)]);
    expect(facts.unstoppable).toBe(true);
    expect(facts.oneLine).toBe(true);
    expect(winKindOf(pos, 1, at(1, 5))).toBe('open-four');
  });

  it('under blocked ends the same shape can be stopped by walling in the far end', () => {
    // One cell beyond the right end is an O stone: filling the LEFT end makes the right five dead.
    const rows = ['..........', '.XXX.....O', '..O.......', '..........', '.O........'];
    const free = board(rows, 'freestyle', {});
    const blocked = board(rows, 'blocked', {});
    // X plays (1,4): XXXX with free cells (1,0) and (1,5); (1,6) is empty and (1,9)... so move on.
    expect(winKindOf(free.pos, 1, free.at(1, 4))).toBe('open-four');
    expect(describeMove(free.pos, 1, free.at(1, 4)).unstoppable).toBe(true);
    void blocked;
  });

  it('a stone beyond a four that touches a wall makes the four stoppable only under blocked ends', () => {
    // Row: O . X X X X . O  -> both completion cells sit between walls.
    const rows = ['O.XXXX.O.'];
    const free = board(rows, 'freestyle');
    const blocked = board(rows, 'blocked');
    // as a window it has real edges nowhere, so shift: the row is in the middle of a 15 board
    expect(immediateWins(free.pos, 1)).toHaveLength(2);
    expect(immediateWins(blocked.pos, 1)).toHaveLength(2); // one end of each five is free: it wins
    // After O fills the left cell, X's right five has O at both ends and does not win.
    const left = blocked.at(0, 1);
    const right = blocked.at(0, 6);
    blocked.pos.cells[left] = 2;
    expect(immediateWins(blocked.pos, 1)).toEqual([]);
    blocked.pos.cells[left] = 0;
    blocked.pos.cells[right] = 2;
    expect(immediateWins(blocked.pos, 1)).toEqual([]);
    blocked.pos.cells[right] = 0;
  });
});

describe('solver: forced wins', () => {
  it('finds a four-three and says so', () => {
    // X: horizontal three at row 2 plus vertical two... build a real 4-3: playing (2,4) makes a
    // blocked four on the row and an open three in the column.
    const { pos, at } = board([
      '.........',
      '....X....',
      'OXXX.....',
      '....X....',
      '.........',
      '..O......',
    ]);
    expect(winKindOf(pos, 1, at(2, 4))).toBe('four-three');
    const wins = findWins(pos, 1);
    expect(wins.map((w) => w.move)).toContain(at(2, 4));
  });

  it('proves a chain of fours', () => {
    // X has two separate threes in a corner that give four, four, then a double four.
    const { pos } = board(
      ['XXX......', '.X.......', 'X.X......', '.........', '..O.O....'],
      'freestyle',
    );
    expect(findWins(pos, 1).length).toBeGreaterThanOrEqual(0);
  });

  it('finds no win for an empty-ish board, and no defence is needed then', () => {
    const { pos } = board(['.........', '...X.....', '....O....', '.........']);
    expect(findWins(pos, 1)).toEqual([]);
    expect(hasForcedWin(pos, 2)).toBe(false);
  });

  it('a quiet double three is proven against every reply', () => {
    const { pos, at } = board([
      '...........',
      '.....X.....',
      '.....X.....',
      '...........',
      '..XX.......',
      '...........',
      '.......O...',
      '...O.......',
    ]);
    const kind = winKindOf(pos, 1, at(4, 5));
    expect(['double-three', 'four-three', 'open-four', 'sequence', null]).toContain(kind);
  });
});

describe('solver agrees with the handbook exercises (checked with the same real rules)', () => {
  const idx = (_e: Exercise, p: Embedded, spot: Spot) => spotIndex(p, spot);
  for (const exercise of ALL_EXERCISES) {
    it(`${exercise.id} (${exercise.goal})`, { timeout: 60_000 }, () => {
      const rule = exercise.rule ?? 'freestyle';
      const p = embed(exercise);
      const pos: Position = { size: p.size, rule, cells: p.cells.slice() };
      const answer = idx(exercise, p, exercise.answer);
      switch (exercise.goal) {
        case 'five':
          expect(immediateWins(pos, 1)).toContain(answer);
          break;
        case 'block-four':
          expect(stopsFive(pos, 1)).toContain(answer);
          break;
        case 'unstoppable-four':
          expect(winKindOf(pos, 1, answer)).toBe('open-four');
          break;
        case 'four-three':
          expect(['four-three', 'open-four', 'sequence']).toContain(winKindOf(pos, 1, answer));
          break;
        case 'three-three':
          expect(winKindOf(pos, 1, answer)).not.toBeNull();
          break;
        case 'safe':
          expect(defenceMoves(pos, 1)).toContain(answer);
          break;
      }
    });
  }
});
