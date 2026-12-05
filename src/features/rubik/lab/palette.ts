import { t } from '@/i18n/core';
import type { Face } from '../domain/cube';

/**
 * The course teaches with the cube held yellow on top and green in front (the way most solving
 * guides hold it for the last layer). The simulator names a sticker by the face it starts on, so
 * this table says which real colour belongs to each face. It matches a real cube: white opposite
 * yellow, green opposite blue, red opposite orange, with orange on the right.
 */
export const LAB_COLORS: Record<Face, string> = {
  U: '#facc15',
  D: '#f8fafc',
  F: '#22c55e',
  B: '#2563eb',
  R: '#f97316',
  L: '#dc2626',
};

/** The usual cubing letter on a sticker, so colour is never the only signal. */
export const COLOR_LETTER: Record<Face, string> = {
  U: 'Y',
  D: 'W',
  F: 'G',
  B: 'B',
  R: 'O',
  L: 'R',
};

/** Text colour that reads on each sticker colour. */
export const LETTER_INK: Record<Face, string> = {
  U: '#1f2937',
  D: '#1f2937',
  F: '#052e16',
  B: '#ffffff',
  R: '#431407',
  L: '#ffffff',
};

/** The colour of the sticker that starts on this face, in words (call at render time). */
export function colorName(face: Face): string {
  switch (face) {
    case 'U':
      return t('yellow');
    case 'D':
      return t('white');
    case 'F':
      return t('green');
    case 'B':
      return t('blue');
    case 'R':
      return t('orange');
    case 'L':
      return t('red');
  }
}
