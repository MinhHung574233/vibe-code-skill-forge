import { t } from '@/i18n/core';

/** How strong a threat is: a five, a four the opponent cannot stop, or a four plus a three. */
export type ThreatLevel = 'five' | 'open-four' | 'four-three';

/**
 * Outlines the board can draw on a cell, on top of the stones. Each has its own SHAPE or glyph as
 * well as its own colour: bad = dashed square with a cross, good = ring with a tick, hint = dashed
 * square with a question mark, threat = square outline (solid for you, dashed for the opponent)
 * with 5, 4 or 43 inside.
 */
export type BoardMark =
  | { readonly index: number; readonly kind: 'bad' | 'good' | 'hint' }
  | {
      readonly index: number;
      readonly kind: 'threat';
      readonly side: 'you' | 'opponent';
      readonly level: ThreatLevel;
    };

/** The part of the board that is shown (inclusive cell bounds). Cropping makes the cells bigger. */
export interface BoardView {
  readonly top: number;
  readonly left: number;
  readonly bottom: number;
  readonly right: number;
}

/** What a screen reader says about a marked cell. */
export function markLabel(mark: BoardMark): string {
  switch (mark.kind) {
    case 'bad':
      return t('wrong move');
    case 'good':
      return t('correct move');
    case 'hint':
      return t('suggested move');
    case 'threat':
      if (mark.side === 'you') {
        return mark.level === 'five'
          ? t('you would make five here')
          : mark.level === 'open-four'
            ? t('you would make an open four here')
            : t('you would make a four-three here');
      }
      return mark.level === 'five'
        ? t('the opponent would make five here')
        : mark.level === 'open-four'
          ? t('the opponent would make an open four here')
          : t('the opponent would make a four-three here');
  }
}

/** The short glyph drawn inside a threat outline. */
export const threatGlyph = (level: ThreatLevel): string =>
  level === 'five' ? '5' : level === 'open-four' ? '4' : '43';
