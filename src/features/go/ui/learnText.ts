import { t } from '@/i18n/core';
import { BLACK, WHITE } from '../domain/board';
import type { Reason } from '../domain/exercise';
import type { GameResult } from '../domain/game';

/**
 * Turns a sentence from the exercise engine into the learner's language. The engine hands back the
 * English sentence and its numbers; words inside the numbers (a colour name) are translated too.
 */
export function reasonText(reason: Reason): string {
  const params = reason.params
    ? Object.fromEntries(
        Object.entries(reason.params).map(([key, value]) => [
          key,
          typeof value === 'string' ? t(value) : value,
        ]),
      )
    : undefined;
  return t(reason.text, params);
}

/** "Black wins by 4.5 points (B+4.5)" for a finished game, "The game is a draw." for a tie. */
export function resultLine(result: GameResult): string {
  if (result.winner === 'draw') return t('The game is a draw.');
  return t('{winner} wins by {margin} points ({text})', {
    winner: result.winner === BLACK ? t('Black') : result.winner === WHITE ? t('White') : '',
    margin: result.margin,
    text: result.text,
  });
}
