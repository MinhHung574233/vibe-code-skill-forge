import { otherStone, type Stone } from '../domain/board';
import type { PuzzleKind } from './model';
import {
  defenceMoves,
  findWins,
  hasThreat,
  immediateWins,
  stopsFive,
  type Position,
  type WinKind,
  type WinMove,
} from './solver';

export interface Analysis {
  readonly kind: PuzzleKind;
  /** Every move that solves the position, in board order. */
  readonly answers: readonly number[];
}

/** Quickest first: a puzzle is named after the quickest way to win that its position has. */
const ORDER: readonly WinKind[] = ['five', 'open-four', 'four-three', 'sequence', 'double-three'];

function quickest(wins: readonly WinMove[]): WinKind {
  let best: WinKind = 'double-three';
  for (const win of wins) if (ORDER.indexOf(win.kind) < ORDER.indexOf(best)) best = win.kind;
  return best;
}

const sorted = (cells: readonly number[]): number[] => [...cells].sort((a, b) => a - b);

/**
 * What a position asks of the side to move, with every answer. Null when it asks nothing clear
 * (no forced win to find, nothing to defend, or no proven defence).
 *
 *  - the mover can make five: 'five';
 *  - the opponent threatens five: 'block-four' (all the moves that leave them no five);
 *  - the mover has a forced win: named after its quickest kind, answers = all forced wins;
 *  - otherwise, if the opponent would have a forced win with the move: a defence puzzle, answers =
 *    all moves after which the solver finds no forced win for the opponent.
 */
export function analyse(pos: Position, toMove: Stone): Analysis | null {
  if (!hasThreat(pos.cells, pos.size)) return null; // nobody has even a three: nothing to solve
  const opponent = otherStone(toMove);
  const five = immediateWins(pos, toMove);
  if (five.length > 0) return { kind: 'five', answers: sorted(five) };
  if (immediateWins(pos, opponent).length > 0) {
    const answers = stopsFive(pos, toMove);
    return answers.length > 0 ? { kind: 'block-four', answers: sorted(answers) } : null;
  }
  const wins = findWins(pos, toMove);
  if (wins.length > 0) {
    const kind = quickest(wins);
    return {
      kind: kind === 'five' ? 'open-four' : kind,
      answers: sorted(wins.map((w) => w.move)),
    };
  }
  const threats = findWins(pos, opponent, { maxFours: 3 });
  if (threats.length === 0) return null;
  const answers = defenceMoves(pos, toMove);
  if (answers.length === 0) return null;
  return {
    kind: quickest(threats) === 'open-four' ? 'defend-three' : 'defend-four-three',
    answers: sorted(answers),
  };
}

/** The tier a kind belongs to when the blocked-ends rule is not what makes it interesting. */
export function tierOfKind(kind: PuzzleKind): 'easy' | 'medium' | 'hard' {
  switch (kind) {
    case 'five':
    case 'block-four':
    case 'open-four':
      return 'easy';
    case 'four-three':
    case 'double-three':
    case 'defend-three':
      return 'medium';
    case 'sequence':
    case 'defend-four-three':
      return 'hard';
  }
}
