import { describe, expect, it } from 'vitest';
import { chooseMove } from '../domain/ai/engine';
import { otherStone, OBSTACLE } from '../domain/board';
import { winningLine } from '../domain/rules';
import { completingCells, isForcedWin } from '../handbook/analysis';
import { analyse, tierOfKind } from './analyse';
import { boardOf, positionOf, TIERS, windowOf, type Puzzle } from './model';
import { dailyPuzzle, puzzlesOf, tierCounts, EMPTY_TACTICS } from './progress';
import { PUZZLES } from './puzzles';
import { describeMove, immediateWins } from './solver';

const MATE = 999_000;

describe('the puzzle bank', () => {
  it('has at least 60 puzzles with unique ids, spread over the tiers', () => {
    expect(PUZZLES.length).toBeGreaterThanOrEqual(60);
    expect(new Set(PUZZLES.map((p) => p.id)).size).toBe(PUZZLES.length);
    for (const tier of ['easy', 'medium', 'hard'] as const) {
      expect(puzzlesOf(tier).length).toBeGreaterThanOrEqual(15);
    }
    expect(puzzlesOf('blocked').length).toBeGreaterThanOrEqual(10);
    expect(tierCounts(EMPTY_TACTICS).map((c) => c.tier)).toEqual([...TIERS]);
  });

  it('covers every kind of puzzle the trainer teaches, under both rules', () => {
    const kinds = new Set(PUZZLES.map((p) => p.kind));
    for (const kind of [
      'five',
      'block-four',
      'open-four',
      'four-three',
      'double-three',
      'defend-three',
      'sequence',
      'defend-four-three',
    ] as const) {
      expect(kinds.has(kind), kind).toBe(true);
    }
    expect(PUZZLES.some((p) => p.rule === 'freestyle')).toBe(true);
    expect(PUZZLES.some((p) => p.rule === 'blocked')).toBe(true);
    expect(PUZZLES.some((p) => p.obstacles.length > 0)).toBe(true);
  });

  it('keeps each puzzle in the tier of its kind (the blocked tier uses the blocked rule)', () => {
    for (const p of PUZZLES) {
      if (p.tier === 'blocked') expect(p.rule).toBe('blocked');
      else expect(p.tier).toBe(tierOfKind(p.kind));
    }
  });

  it('gives the same daily puzzle for the same date, and varies over dates', () => {
    expect(dailyPuzzle('2026-11-28')?.id).toBe(dailyPuzzle('2026-11-28')?.id);
    const ids = new Set(
      Array.from(
        { length: 40 },
        (_, d) => dailyPuzzle(`2026-12-${String(d + 1).padStart(2, '0')}`)?.id,
      ),
    );
    expect(ids.size).toBeGreaterThan(10);
  });
});

function checkPosition(p: Puzzle) {
  const board = boardOf(p); // throws unless the move list is a legal alternating game
  const cells = board.game.cells;
  let x = 0;
  let o = 0;
  let blocked = 0;
  cells.forEach((v) => {
    if (v === 1) x++;
    else if (v === 2) o++;
    else if (v === OBSTACLE) blocked++;
  });
  return { board, x, o, blocked };
}

describe.each(PUZZLES.map((p) => [p.id, p] as const))('puzzle %s', (_id, p) => {
  const { board, x, o, blocked } = checkPosition(p);
  const me = board.toMove;
  const opponent = otherStone(me);
  const pos = () => positionOf(board);

  it('is a legal position: alternating stones, right side to move, nobody has won', () => {
    expect(x + o).toBe(p.moves.length);
    expect(me === 1 ? x === o : x === o + 1).toBe(true);
    expect(blocked).toBe(p.obstacles.length);
    expect(board.game.status.kind).toBe('playing');
    const cells = board.game.cells;
    for (let i = 0; i < cells.length; i++) {
      if (cells[i] === 1 || cells[i] === 2) {
        expect(winningLine(cells, p.size, i, p.rule)).toBeNull();
      }
    }
    expect(cells[board.lastMove ?? 0]).toBe(opponent);
  });

  it('has answers that are empty cells, listed once, inside the cropped view', () => {
    expect(p.answers.length).toBeGreaterThan(0);
    expect(new Set(p.answers).size).toBe(p.answers.length);
    expect([...p.answers].sort((a, b) => a - b)).toEqual(p.answers);
    const view = windowOf(p);
    for (const cell of p.answers) {
      expect(board.game.cells[cell]).toBe(0);
      const row = Math.floor(cell / p.size);
      const col = cell % p.size;
      expect(row >= view.top && row <= view.bottom && col >= view.left && col <= view.right).toBe(
        true,
      );
    }
    for (const cell of p.moves) {
      const row = Math.floor(cell / p.size);
      const col = cell % p.size;
      expect(row >= view.top && row <= view.bottom && col >= view.left && col <= view.right).toBe(
        true,
      );
    }
  });

  it(
    'is proven from scratch by the solver: this kind, exactly these answers',
    { timeout: 60_000 },
    () => {
      const analysis = analyse(pos(), me);
      expect(analysis).toEqual({ kind: p.kind, answers: p.answers });
    },
  );

  it('leaves the opponent no five to play: before the move (unless it is a block or a win), and after every answer', () => {
    // A winning five ends the game, so a five puzzle may even leave the opponent a four of their own.
    if (p.kind === 'five') return;
    if (p.kind !== 'block-four') expect(immediateWins(pos(), opponent)).toEqual([]);
    for (const answer of p.answers) {
      expect(describeMove(pos(), me, answer).opponentFives).toEqual([]);
    }
  });

  it('is checked a second way, with the handbook analysis', { timeout: 60_000 }, () => {
    const cells = board.game.cells.slice();
    // The handbook helpers speak for the first player, so swap colours when the second moves.
    const swapped = me === 1 ? cells : cells.map((v) => (v === 1 ? 2 : v === 2 ? 1 : v));
    const rule = p.rule;
    if (p.kind === 'five') {
      expect(completingCells(swapped, p.size, 1, rule)).toEqual(p.answers);
    } else if (p.kind === 'block-four') {
      // every empty cell: it is an answer exactly when the opponent has no five afterwards
      const stops: number[] = [];
      swapped.forEach((v, i) => {
        if (v !== 0) return;
        swapped[i] = 1;
        if (completingCells(swapped, p.size, 2, rule).length === 0) stops.push(i);
        swapped[i] = 0;
      });
      expect(stops).toEqual(p.answers);
    } else if (
      p.rule === 'freestyle' &&
      (p.kind === 'open-four' || p.kind === 'four-three' || p.kind === 'sequence')
    ) {
      for (const answer of p.answers) {
        const proof = isForcedWin(swapped, p.size, 1, answer, rule, false);
        const alsoQuiet = proof || isForcedWin(swapped, p.size, 1, answer, rule, true);
        expect(alsoQuiet, `answer ${answer}`).toBe(true);
      }
    }
  });

  it(
    'agrees with the Hard engine (same position, same rule and blocked squares)',
    { timeout: 60_000 },
    () => {
      const ask = (history: readonly number[]) =>
        chooseMove({
          size: p.size,
          moves: history,
          level: 'hard',
          rule: p.rule,
          obstacles: p.obstacles,
          limits: { maxNodes: 60_000, maxMs: 600_000 },
        });
      const reply = ask(p.moves);
      if (['five', 'block-four', 'defend-three', 'defend-four-three'].includes(p.kind)) {
        expect(p.answers).toContain(reply.move);
      } else if (reply.score >= MATE) {
        expect(p.answers).toContain(reply.move);
      }
      if (p.kind === 'defend-three' || p.kind === 'defend-four-three') {
        for (const answer of p.answers) {
          expect(ask([...p.moves, answer]).score).toBeLessThan(MATE);
        }
      }
    },
  );
});

describe('blocked-ends puzzles are about the rule', () => {
  it('each one has a different answer under the free rule', { timeout: 120_000 }, () => {
    for (const p of puzzlesOf('blocked')) {
      const board = boardOf(p);
      const free = analyse({ ...positionOf(board), rule: 'freestyle' }, board.toMove);
      const same = free && free.kind === p.kind && free.answers.join() === p.answers.join();
      expect(same, p.id).toBe(false);
    }
  });
});
