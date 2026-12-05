import { t } from '@/i18n/core';
import type { FailReason, PositionGoal, SuccessReason } from '../domain/positions';

/**
 * The words around a training position's goal and result. Every sentence is one whole `t()` key
 * with {placeholders}, so Vietnamese word order is free.
 */

export function goalText(goal: PositionGoal, maxMoves: number): string {
  switch (goal.type) {
    case 'mate':
      return t('Checkmate the enemy king in at most {n} moves.', { n: maxMoves });
    case 'promote':
      return t('Promote your pawn and keep the new piece, in at most {n} moves.', { n: maxMoves });
    case 'material':
      return t('Win material until you are ahead by at least {lead} pawns, in at most {n} moves.', {
        lead: goal.lead,
        n: maxMoves,
      });
  }
}

export function successText(reason: SuccessReason, moves: number, lead: number): string {
  switch (reason) {
    case 'checkmate':
      return moves === 1
        ? t('Checkmate! You did it in {n} move.', { n: moves })
        : t('Checkmate! You did it in {n} moves.', { n: moves });
    case 'promotion':
      return t('Your pawn promoted and the new piece is safe. Well done.');
    case 'material':
      return t('You are ahead by {lead} pawns. Well done.', { lead });
  }
}

export function failText(reason: FailReason, maxMoves: number): string {
  switch (reason) {
    case 'out of moves':
      return t('You ran out of moves: the goal was not reached in {n} moves.', { n: maxMoves });
    case 'checkmated':
      return t('The engine checkmated you.');
    case 'stalemate':
      return t(
        'Stalemate: the side to move had no legal move and was not in check, so the game is a draw.',
      );
    case 'insufficient material':
      return t('Draw: neither side has enough pieces left to give checkmate.');
    case 'threefold repetition':
      return t('Draw: the same position came up three times.');
    case 'fifty-move rule':
      return t('Draw: 50 moves passed without a capture or a pawn move.');
    case 'pawn lost':
      return t('Your pawn was lost, so it can no longer promote.');
    case 'illegal move':
      return t('That attempt could not continue.');
  }
}
