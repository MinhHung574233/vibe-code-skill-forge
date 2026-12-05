import { describe, expect, it } from 'vitest';
import { chooseMove } from '../domain/ai/engine';
import { centerIndex } from '../domain/board';
import { playMove, replay, stoneToMove } from '../domain/game';
import { embed, spotIndex, type Embedded } from '../handbook/analysis';
import type { Spot } from '../handbook/types';
import { findThreats, hintReason, hintText, threatMarks } from './assist';
import type { Position } from './solver';

function setup(rows: readonly string[], rule: 'freestyle' | 'blocked' = 'freestyle') {
  const embedded: Embedded = embed({ rows });
  const pos: Position = { size: embedded.size, rule, cells: embedded.cells };
  const at = (r: number, c: number) => spotIndex(embedded, [r, c] as Spot);
  return { pos, at };
}

describe('Show threats', () => {
  it('marks where you would make five, and where the opponent would', () => {
    const { pos, at } = setup([
      '.........',
      '.XXXX....',
      '.........',
      '.OOOO....',
      '.........',
      '.........',
    ]);
    const threats = findThreats(pos, 1);
    expect(
      threats.filter((t) => t.side === 'you' && t.level === 'five').map((t) => t.index),
    ).toEqual([at(1, 0), at(1, 5)]);
    expect(
      threats.filter((t) => t.side === 'opponent' && t.level === 'five').map((t) => t.index),
    ).toEqual([at(3, 0), at(3, 5)]);
  });

  it('marks the cell that would make an open four, for either side', () => {
    const { pos, at } = setup(['.........', '..XXX....', '.........', '...OO....', '.O.......']);
    const marks = findThreats(pos, 1);
    expect(
      marks.filter((t) => t.side === 'you' && t.level === 'open-four').map((t) => t.index),
    ).toEqual([at(1, 1), at(1, 5)]);
    // the opponent has only two in a row: nothing to mark for them
    expect(marks.filter((t) => t.side === 'opponent')).toEqual([]);
  });

  it('marks a four-three', () => {
    const { pos, at } = setup([
      '.........',
      '....X....',
      'OXXX.....',
      '....X....',
      '.........',
      '..O......',
    ]);
    expect(
      findThreats(pos, 1).some(
        (t) => t.index === at(2, 4) && t.side === 'you' && t.level === 'four-three',
      ),
    ).toBe(true);
  });

  it('says nothing on a quiet board', () => {
    const { pos } = setup(['.........', '...X.....', '....O....', '.........']);
    expect(findThreats(pos, 1)).toEqual([]);
  });

  it('turns threats into marks, one per cell, preferring your own chance', () => {
    const marks = threatMarks([
      { index: 5, side: 'opponent', level: 'five' },
      { index: 5, side: 'you', level: 'open-four' },
      { index: 7, side: 'opponent', level: 'five' },
    ]);
    expect(marks).toHaveLength(2);
    expect(marks.find((m) => m.index === 5)).toMatchObject({ kind: 'threat', side: 'you' });
  });

  it('is fast on 19 x 19, from real engine games (well under 50 ms on average)', () => {
    let worst = 0;
    let total = 0;
    let count = 0;
    for (let seed = 1; seed <= 3; seed++) {
      let game = replay(19, [centerIndex(19)], { rule: seed === 2 ? 'blocked' : 'freestyle' });
      for (let k = 0; k < 70 && game.status.kind === 'playing'; k++) {
        const move = chooseMove({
          size: 19,
          moves: game.moves,
          level: 'easy',
          rule: game.rule,
          seed: seed * 31 + k,
          limits: { maxNodes: 600, maxMs: 60_000 },
        }).move;
        if (game.cells[move] !== 0) break;
        game = playMove(game, move);
        if (game.moves.length < 20 || game.status.kind !== 'playing') continue;
        const start = performance.now();
        findThreats({ size: 19, rule: game.rule, cells: game.cells.slice() }, stoneToMove(game));
        const took = performance.now() - start;
        worst = Math.max(worst, took);
        total += took;
        count++;
      }
    }
    expect(count).toBeGreaterThan(20);
    expect(total / count).toBeLessThan(20);
    expect(worst).toBeLessThan(150);
  });
});

describe('Hint explanations are only given when true', () => {
  it('five, block, open four, four-three', () => {
    const five = setup(['.........', '.XXXX....', '.........', '.O.O.O...']);
    expect(hintReason(five.pos, 1, five.at(1, 5))).toBe('five');
    const block = setup(['XOOOO....', '.........', '.X.......', '..X......']);
    expect(hintReason(block.pos, 1, block.at(0, 5))).toBe('block-four');
    const open = setup(['.........', '..XXX....', '.........', '...OO....', '.O.......']);
    expect(hintReason(open.pos, 1, open.at(1, 5))).toBe('open-four');
    const fourThree = setup([
      '.........',
      '....X....',
      'OXXX.....',
      '....X....',
      '.........',
      '..O......',
    ]);
    expect(hintReason(fourThree.pos, 1, fourThree.at(2, 4))).toBe('four-three');
  });

  it('"builds your strongest line" only when the move really lengthens it', () => {
    const board = setup(['.........', '..XX.....', '.........', '....O....', '.O.......']);
    // a third stone on the two-in-a-row: strongest line grows from 2 to 3
    expect(hintReason(board.pos, 1, board.at(1, 4))).toBe('builds-line');
    // a stone far away does not
    expect(hintReason(board.pos, 1, board.at(4, 8))).toBe('engine');
  });

  it('never claims a block when the opponent keeps a five', () => {
    const board = setup(['.OOOO....', '.........', '.X.......', '..X......', '.........']);
    // blocking one end of an open four leaves the other: not a block
    expect(hintReason(board.pos, 1, board.at(0, 0))).not.toBe('block-four');
  });

  it('has words for every reason', () => {
    for (const reason of [
      'five',
      'block-four',
      'open-four',
      'four-three',
      'builds-line',
      'engine',
    ] as const) {
      expect(hintText(reason).length).toBeGreaterThan(10);
    }
  });
});
