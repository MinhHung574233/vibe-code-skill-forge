import { t } from '@/i18n/core';
import type { PuzzleKind, TierId } from './model';

/** Words for the trainer. All translated at call time (render), never at import. */

export function tierLabel(tier: TierId): string {
  switch (tier) {
    case 'easy':
      return t('Easy');
    case 'medium':
      return t('Medium');
    case 'hard':
      return t('Hard');
    case 'blocked':
      return t('Blocked ends');
  }
}

export function tierNote(tier: TierId): string {
  switch (tier) {
    case 'easy':
      return t('Make five, block a four, make an open four.');
    case 'medium':
      return t('Four-three, double three, and defending against a three.');
    case 'hard':
      return t('Chains of fours, and defending against a four-three.');
    case 'blocked':
      return t('Positions where the blocked-ends rule changes the answer.');
  }
}

/** The theme of a puzzle, shown above the board. */
export function kindLabel(kind: PuzzleKind): string {
  switch (kind) {
    case 'five':
      return t('Make five');
    case 'block-four':
      return t('Block a four');
    case 'open-four':
      return t('Open four');
    case 'four-three':
      return t('Four-three (4-3)');
    case 'double-three':
      return t('Double three (3-3)');
    case 'defend-three':
      return t('Defend against a three');
    case 'sequence':
      return t('Chain of fours');
    case 'defend-four-three':
      return t('Defend against a four-three');
  }
}

/** What is asked above the board. */
export function promptOf(kind: PuzzleKind): string {
  switch (kind) {
    case 'five':
      return t('Make five in a row.');
    case 'block-four':
      return t('The opponent threatens to make five. Stop them.');
    case 'open-four':
      return t('Find the move that wins by making a four the opponent cannot stop.');
    case 'four-three':
    case 'double-three':
    case 'sequence':
      return t('Find the move that wins by force.');
    case 'defend-three':
    case 'defend-four-three':
      return t('The opponent threatens a winning attack. Find a move that stops it.');
  }
}
