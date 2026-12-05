import { t } from '@/i18n/core';
import { cellName } from '../ui/labels';
import { positionOf, type Puzzle, type PuzzleBoard } from './model';
import { describeMove, winKindOf, type MoveFacts, type WinKind } from './solver';

export interface Feedback {
  readonly correct: boolean;
  /** A sentence that says why, in the learner's language. */
  readonly message: string;
}

const isDefence = (kind: Puzzle['kind']): boolean =>
  kind === 'defend-three' || kind === 'defend-four-three';

/** Why a winning move wins, from how the solver proves it. */
function winReason(kind: WinKind | null, facts: MoveFacts): string {
  switch (kind) {
    case 'five':
      return t('That makes five in a row, so you win.');
    case 'open-four':
      return facts.oneLine
        ? t('That makes an open four: the opponent cannot stop both ends.')
        : t('That makes two fours at once: the opponent can only block one.');
    case 'four-three':
      return t(
        'That makes a four, so the opponent must block. Your second line then becomes a four they cannot stop.',
      );
    case 'sequence':
      return t(
        'That starts a chain of fours. Each one forces a single reply, and the last one cannot be stopped.',
      );
    case 'double-three':
      return t(
        'That makes two threats at once. Whatever the opponent replies, you can still make a four they cannot stop.',
      );
    case null:
      return t('That wins by force.');
  }
}

/** Why a correct answer is correct (also used when the answer is revealed). */
function rightReason(puzzle: Puzzle, board: PuzzleBoard, move: number): string {
  if (puzzle.kind === 'block-four') {
    return t('That stops the opponent from making five.');
  }
  if (isDefence(puzzle.kind)) {
    return t(
      'Good defence: after this move the opponent has no open four, four-three, double three or chain of fours.',
    );
  }
  const pos = positionOf(board);
  return winReason(winKindOf(pos, board.toMove, move), describeMove(pos, board.toMove, move));
}

/** Why a tapped cell is not an answer. Every sentence is a fact the rules confirm about that move. */
function wrongReason(puzzle: Puzzle, board: PuzzleBoard, move: number): string {
  const pos = positionOf(board);
  const facts = describeMove(pos, board.toMove, move);
  const size = puzzle.size;
  const firstFive = facts.opponentFives[0];
  if (facts.deadFive) {
    return t('That makes five, but both ends are blocked, so it does not win under this rule.');
  }
  if (firstFive !== undefined) {
    if (puzzle.kind === 'block-four' && facts.completions.length > 0) {
      return t('Your four does not help: the opponent makes five first, at {cell}.', {
        cell: cellName(size, firstFive),
      });
    }
    return t('That leaves the opponent a five at {cell}.', { cell: cellName(size, firstFive) });
  }
  if (puzzle.kind === 'five') {
    return t(
      'That does not make five. Look for a row of four stones with a free square at its end.',
    );
  }
  if (isDefence(puzzle.kind)) {
    return t(
      'The opponent can still force a win after that: an open four, a four-three or a chain of fours.',
    );
  }
  if (facts.completions.length > 0 && !facts.unstoppable) {
    return t(
      'That makes a four, but the opponent can stop it with one move, and it does not lead to a forced win.',
    );
  }
  return t('That does not force a win: the opponent gets time to defend.');
}

/** The verdict on a tapped cell. */
export function judgeMove(puzzle: Puzzle, board: PuzzleBoard, move: number): Feedback {
  if (puzzle.answers.includes(move)) {
    return { correct: true, message: rightReason(puzzle, board, move) };
  }
  return { correct: false, message: wrongReason(puzzle, board, move) };
}

/** The explanation shown with "Show the answer" (the first answer stands for all of them). */
export function explainAnswers(puzzle: Puzzle, board: PuzzleBoard): string {
  const first = puzzle.answers[0];
  return first === undefined ? '' : rightReason(puzzle, board, first);
}
