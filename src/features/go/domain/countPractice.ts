import { boardFromRows, type Board } from './board';
import { DEFAULT_KOMI, HANDICAP_KOMI } from './handicap';
import { areaScore, type AreaScore } from './scoring';

/**
 * "Count the score" practice: a finished-looking position (no dead stones, clear borders, a few
 * neutral points) and the question "who wins, and by how much?". The positions are hand-made. Each
 * one carries the totals counted by hand (`black`, `white`); the tests count it again with the
 * scoring module and compare, so a mistake in a diagram cannot ship. The learner's answer is
 * checked by `areaScore` itself, with the komi the app uses (6.5 for an even game, 0.5 with a
 * handicap).
 */

export interface CountPosition {
  id: string;
  rows: readonly string[];
  komi: number;
  /** Black's area (stones + territory) and White's, counted by hand, checked in the tests. */
  black: number;
  white: number;
}

const wall = (row: string, size: number): string[] => Array.from({ length: size }, () => row);

export const COUNT_POSITIONS: readonly CountPosition[] = [
  { id: 'seven-straight', rows: wall('...XO..', 7), komi: DEFAULT_KOMI, black: 28, white: 21 },
  { id: 'seven-white-side', rows: wall('..XO...', 7), komi: DEFAULT_KOMI, black: 21, white: 28 },
  {
    id: 'seven-step',
    rows: ['...XO..', '...XO..', '..XO...', '..XO...', '..XO...', '...XO..', '...XO..'],
    komi: DEFAULT_KOMI,
    black: 25,
    white: 24,
  },
  { id: 'seven-gap', rows: wall('..X.O..', 7), komi: DEFAULT_KOMI, black: 21, white: 21 },
  {
    id: 'seven-flat',
    rows: ['.......', 'OOOOOOO', 'XXXXXXX', '.......', '.......', '.......', '.......'],
    komi: DEFAULT_KOMI,
    black: 35,
    white: 14,
  },
  {
    id: 'nine-step',
    rows: [
      '....XO...',
      '....XO...',
      '....XO...',
      '...XO....',
      '...XO....',
      '....XO...',
      '....XO...',
      '....XO...',
      '....XO...',
    ],
    komi: DEFAULT_KOMI,
    black: 43,
    white: 38,
  },
  {
    id: 'nine-gap',
    rows: [
      '...XO....',
      '...XO....',
      '...XO....',
      '...X.O...',
      '...X.O...',
      '...XO....',
      '...XO....',
      '...XO....',
      '...XO....',
    ],
    komi: DEFAULT_KOMI,
    black: 36,
    white: 43,
  },
  { id: 'nine-big', rows: wall('.....XO..', 9), komi: DEFAULT_KOMI, black: 54, white: 27 },
  { id: 'seven-handicap', rows: wall('...XO..', 7), komi: HANDICAP_KOMI, black: 28, white: 21 },
];

export const countBoard = (position: CountPosition): Board => boardFromRows(position.rows);

export type CountWinner = 'black' | 'white';

/** One way to answer: who wins and by how many points. */
export interface CountOption {
  winner: CountWinner;
  margin: number;
}

export interface CountSolution {
  score: AreaScore;
  winner: CountWinner;
  margin: number;
}

/** The real answer, from the scoring module. Positions never end level (komi has a half point). */
export function solveCount(position: CountPosition): CountSolution {
  const score = areaScore(countBoard(position), position.komi);
  if (score.winner === 'draw') throw new Error(`Position ${position.id} is a draw.`);
  return {
    score,
    winner: score.winner === 1 ? 'black' : 'white',
    margin: Math.abs(score.margin),
  };
}

const sameOption = (a: CountOption, b: CountOption): boolean =>
  a.winner === b.winner && a.margin === b.margin;

/**
 * The answers on offer: the right one and three tempting wrong ones (forgetting the komi, being a
 * point off, and the wrong winner), in a fixed order that differs from position to position.
 */
export function answerOptions(position: CountPosition): CountOption[] {
  const { score, winner, margin } = solveCount(position);
  const other: CountWinner = winner === 'black' ? 'white' : 'black';
  const raw = Math.abs(score.black - score.white);
  const candidates: CountOption[] = [
    { winner, margin },
    // the classic slip: the komi was forgotten
    ...(raw > 0
      ? [
          {
            winner: score.black > score.white ? ('black' as const) : ('white' as const),
            margin: raw,
          },
        ]
      : []),
    { winner: other, margin },
    { winner, margin: margin + 1 },
    { winner, margin: margin > 1 ? margin - 1 : margin + 2 },
    { winner: other, margin: margin + 2 },
  ];
  const picked: CountOption[] = [];
  for (const c of candidates) {
    if (c.margin > 0 && !picked.some((p) => sameOption(p, c))) picked.push(c);
    if (picked.length === 4) break;
  }
  // a fixed rotation by position, so the right answer is not always in the same place
  const turn = [...position.id].reduce((n, ch) => n + ch.charCodeAt(0), 0) % picked.length;
  return [...picked.slice(turn), ...picked.slice(0, turn)];
}

export const isRightAnswer = (position: CountPosition, option: CountOption): boolean =>
  sameOption(solveCount(position), { winner: option.winner, margin: option.margin });

export const countPositionById = (id: string): CountPosition | undefined =>
  COUNT_POSITIONS.find((p) => p.id === id);

/** The first position not yet answered right, then simply the next one in order (wraps around). */
export function nextCountPosition(solved: ReadonlySet<string>, after?: string): CountPosition {
  const start = after ? COUNT_POSITIONS.findIndex((p) => p.id === after) + 1 : 0;
  const order = [...COUNT_POSITIONS.slice(start), ...COUNT_POSITIONS.slice(0, start)];
  return order.find((p) => !solved.has(p.id)) ?? (order[0] as CountPosition);
}
