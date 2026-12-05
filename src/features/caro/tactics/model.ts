import type { BoardSize, Stone } from '../domain/board';
import { replay, stoneToMove, type GameState } from '../domain/game';
import type { CaroRule } from '../domain/rules';
import type { BoardView } from '../ui/boardMarks';
import type { Position } from './solver';

export const TIERS = ['easy', 'medium', 'hard', 'blocked'] as const;
export type TierId = (typeof TIERS)[number];

/**
 * What the puzzle asks. The first three are the easy kinds, then four-three / double-three /
 * defend-three are medium, sequence and defend-four-three are hard. The 'blocked' tier reuses any
 * kind on positions where the blocked-ends rule changes the answer.
 */
export type PuzzleKind =
  | 'five'
  | 'block-four'
  | 'open-four'
  | 'four-three'
  | 'double-three'
  | 'defend-three'
  | 'sequence'
  | 'defend-four-three';

/**
 * One puzzle, as committed to `puzzles.ts`. It is a real game position: the move list (stone 1
 * first, alternating) rebuilds it, and the side to move follows from the length. `answers` are
 * ALL the moves that solve it, proven by `solver.ts` in the tests.
 */
export interface Puzzle {
  readonly id: string;
  readonly tier: TierId;
  readonly kind: PuzzleKind;
  readonly size: BoardSize;
  readonly rule: CaroRule;
  readonly obstacles: readonly number[];
  readonly moves: readonly number[];
  readonly answers: readonly number[];
}

export interface PuzzleBoard {
  readonly game: GameState;
  /** The stone the learner plays: the side to move. */
  readonly toMove: Stone;
  readonly lastMove: number | null;
}

/** Rebuilds the position of a puzzle (throws when the move list is not a legal game). */
export function boardOf(
  puzzle: Pick<Puzzle, 'size' | 'rule' | 'obstacles' | 'moves'>,
): PuzzleBoard {
  const game = replay(puzzle.size, puzzle.moves, puzzle);
  return { game, toMove: stoneToMove(game), lastMove: puzzle.moves.at(-1) ?? null };
}

/** A scratch copy of the cells for the solver (it places and removes stones on it). */
export function positionOf(board: PuzzleBoard): Position {
  return { size: board.game.size, rule: board.game.rule, cells: board.game.cells.slice() };
}

/** The part of the board worth showing: the stones and the answers, plus a margin, kept inside. */
const MIN_SPAN = 9;

export function windowOf(puzzle: Puzzle, margin = 2): BoardView {
  const size: number = puzzle.size;
  let top = size;
  let left = size;
  let bottom = -1;
  let right = -1;
  for (const cell of [...puzzle.moves, ...puzzle.answers]) {
    const row = Math.floor(cell / size);
    const col = cell % size;
    top = Math.min(top, row);
    bottom = Math.max(bottom, row);
    left = Math.min(left, col);
    right = Math.max(right, col);
  }
  top = Math.max(0, top - margin);
  left = Math.max(0, left - margin);
  bottom = Math.min(size - 1, bottom + margin);
  right = Math.min(size - 1, right + margin);
  const grow = (low: number, high: number): [number, number] => {
    let lo = low;
    let hi = high;
    while (hi - lo + 1 < Math.min(MIN_SPAN, size)) {
      if (lo > 0) lo--;
      if (hi - lo + 1 < Math.min(MIN_SPAN, size) && hi < size - 1) hi++;
    }
    return [lo, hi];
  };
  const [t, b] = grow(top, bottom);
  const [l, r] = grow(left, right);
  return { top: t, left: l, bottom: b, right: r };
}
