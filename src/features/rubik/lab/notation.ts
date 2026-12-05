import { t } from '@/i18n/core';
import { parseAlgorithm, type Face } from '../domain/cube';

/**
 * What every cube symbol means, in plain words. The sentences are built from small tables
 * (which layer turns, where the pieces go) and notation.test.ts replays each claim on the
 * simulator, so the explanation can never say something the cube does not do.
 */
export type MoveKind = 'face' | 'wide' | 'slice' | 'rotation';

export type Amount = 1 | -1 | 2;

export interface ParsedToken {
  token: string;
  base: string;
  amount: Amount;
  kind: MoveKind;
}

const FACE_LETTERS = 'UDLRFB';
const WIDE_LETTERS = 'udlrfb';
const SLICE_LETTERS = 'MES';
const ROTATION_LETTERS = 'xyz';

export function moveKind(base: string): MoveKind | null {
  if (base.length !== 1) return null;
  if (FACE_LETTERS.includes(base)) return 'face';
  if (WIDE_LETTERS.includes(base)) return 'wide';
  if (SLICE_LETTERS.includes(base)) return 'slice';
  if (ROTATION_LETTERS.includes(base)) return 'rotation';
  return null;
}

/** Splits one symbol such as `R'` or `U2`. Returns null when it is not a cube move. */
export function parseToken(token: string): ParsedToken | null {
  const parsed = parseAlgorithm(token);
  if (!parsed || parsed.length !== 1) return null;
  const move = parsed[0];
  if (!move) return null;
  const kind = moveKind(move.name);
  if (!kind) return null;
  return { token, base: move.name, amount: move.amount, kind };
}

/** Splits an algorithm into its symbols (whitespace separated). */
export function tokenize(moves: string): string[] {
  return moves.trim().split(/\s+/).filter(Boolean);
}

/** The side of the cube a layer's pieces start on and move to for a clockwise turn. */
export interface Flow {
  from: Face;
  to: Face;
}

/**
 * For a clockwise quarter turn: pieces on the `from` side of the turning layer swing to the
 * `to` side. Faces and their wide versions turn the same way; slices follow the face noted in
 * brackets (M follows L, E follows D, S follows F); x, y, z follow R, U, F.
 */
export const FLOW: Readonly<Record<string, Flow>> = {
  U: { from: 'F', to: 'L' },
  D: { from: 'F', to: 'R' },
  R: { from: 'F', to: 'U' },
  L: { from: 'F', to: 'D' },
  F: { from: 'U', to: 'R' },
  B: { from: 'U', to: 'L' },
  u: { from: 'F', to: 'L' },
  d: { from: 'F', to: 'R' },
  r: { from: 'F', to: 'U' },
  l: { from: 'F', to: 'D' },
  f: { from: 'U', to: 'R' },
  b: { from: 'U', to: 'L' },
  M: { from: 'U', to: 'F' },
  E: { from: 'F', to: 'R' },
  S: { from: 'U', to: 'R' },
  x: { from: 'F', to: 'U' },
  y: { from: 'F', to: 'L' },
  z: { from: 'U', to: 'R' },
};

/** The face a slice, wide turn or rotation follows (same turning direction). */
export const FOLLOWS: Readonly<Record<string, Face>> = {
  u: 'U',
  d: 'D',
  r: 'R',
  l: 'L',
  f: 'F',
  b: 'B',
  M: 'L',
  E: 'D',
  S: 'F',
  x: 'R',
  y: 'U',
  z: 'F',
};

export const OPPOSITE: Readonly<Record<Face, Face>> = {
  U: 'D',
  D: 'U',
  L: 'R',
  R: 'L',
  F: 'B',
  B: 'F',
};

/** Where a sticker on the `from` side ends up for this amount (the claim the tests replay). */
export function flowFor(base: string, amount: Amount): Flow | null {
  const flow = FLOW[base];
  if (!flow) return null;
  if (amount === 1) return flow;
  if (amount === -1) return { from: flow.to, to: flow.from };
  return { from: flow.from, to: OPPOSITE[flow.from] };
}

/** The face letter a symbol is built on, upper case: `r` → `R`. */
function faceOf(base: string): Face {
  return base.toUpperCase() as Face;
}

export function faceName(face: Face): string {
  switch (face) {
    case 'U':
      return t('top face');
    case 'D':
      return t('bottom face');
    case 'L':
      return t('left face');
    case 'R':
      return t('right face');
    case 'F':
      return t('front face');
    case 'B':
      return t('back face');
  }
}

/** A side of the cube as a place: "the top". */
function sideName(face: Face): string {
  switch (face) {
    case 'U':
      return t('top side');
    case 'D':
      return t('bottom side');
    case 'L':
      return t('left side');
    case 'R':
      return t('right side');
    case 'F':
      return t('front side');
    case 'B':
      return t('back side');
  }
}

function spokenLetter(base: string): string {
  return base;
}

function directionPhrase(amount: Amount): string {
  if (amount === 1) return t('a quarter turn clockwise');
  if (amount === -1) return t('a quarter turn counter-clockwise');
  return t('a half turn');
}

/** The layers a symbol turns, as a short noun phrase for spoken labels. */
function subjectName(parsed: ParsedToken): string {
  const face = faceOf(parsed.base);
  switch (parsed.kind) {
    case 'face':
      return faceName(face);
    case 'wide':
      return t('{face} and the middle layer next to it', { face: faceName(face) });
    case 'slice':
      if (parsed.base === 'M') return t('middle layer between left and right');
      if (parsed.base === 'E') return t('middle layer between top and bottom');
      return t('middle layer between front and back');
    case 'rotation':
      return t('whole cube');
  }
}

/** A short spoken name for a chip, e.g. "right face, clockwise". */
export function moveLabel(token: string): string {
  const parsed = parseToken(token);
  if (!parsed) return token;
  const name = subjectName(parsed);
  if (parsed.amount === 1) return t('{name}, clockwise', { name });
  if (parsed.amount === -1) return t('{name}, counter-clockwise', { name });
  return t('{name}, half turn', { name });
}

/**
 * Plain-English explanation of one symbol: the first sentence is the headline, the rest add
 * detail. Call at render time (it translates). Unknown symbols get a single gentle sentence.
 */
export function describeMove(token: string): string[] {
  const parsed = parseToken(token);
  if (!parsed)
    return [t('{token} is not a cube move. Moves are letters such as R, U or F.', { token })];
  const { base, amount, kind } = parsed;
  const lines: string[] = [];
  const flow = flowFor(base, amount);
  const face = faceOf(base);
  const letter = spokenLetter(base);

  if (kind === 'face') {
    if (amount === 1) {
      lines.push(
        t(
          '{symbol}: turn the {face} a quarter turn clockwise, as if you look straight at that face.',
          { symbol: token, face: faceName(face) },
        ),
      );
    } else if (amount === -1) {
      lines.push(
        t(
          '{symbol}: turn the {face} a quarter turn counter-clockwise. The little tick means “the other way round”. Say it “{letter} prime”.',
          { symbol: token, face: faceName(face), letter },
        ),
      );
    } else {
      lines.push(
        t(
          '{symbol}: turn the {face} a half turn (two quarter turns). The direction does not matter. Say it “{letter} two”.',
          { symbol: token, face: faceName(face), letter },
        ),
      );
    }
    lines.push(
      t(
        'Only the layer on that face turns. The middle piece of the face (the centre) stays where it is.',
      ),
    );
  } else if (kind === 'wide') {
    lines.push(
      t(
        '{symbol}: a small letter is a wide turn. Turn the {face} and the middle layer next to it together, {dir}.',
        { symbol: token, face: faceName(face), dir: directionPhrase(amount) },
      ),
    );
    lines.push(
      t('It turns the same way as {base}, but two layers move instead of one.', {
        base: face,
      }),
    );
  } else if (kind === 'slice') {
    const follows = FOLLOWS[base] as Face;
    lines.push(
      t('{symbol}: turn only the {layer}, {dir}.', {
        symbol: token,
        layer: subjectName(parsed),
        dir: directionPhrase(amount),
      }),
    );
    lines.push(
      t('The clockwise direction follows {face}: M follows L, E follows D, S follows F.', {
        face: follows,
      }),
    );
  } else {
    const follows = FOLLOWS[base] as Face;
    lines.push(
      t('{symbol}: turn the whole cube in your hands, {dir}, the same way as {face}.', {
        symbol: token,
        dir: directionPhrase(amount),
        face: follows,
      }),
    );
    lines.push(t('Nothing gets scrambled. You only change which side you are looking at.'));
  }

  if (flow) {
    if (kind === 'slice' || kind === 'rotation') {
      lines.push(
        amount === 2
          ? t('The centre piece on the {from} swaps places with the one on the {to}.', {
              from: sideName(flow.from),
              to: sideName(flow.to),
            })
          : t('The centre piece on the {from} moves to the {to}.', {
              from: sideName(flow.from),
              to: sideName(flow.to),
            }),
      );
    } else if (amount === 2) {
      lines.push(
        t('Pieces on the {from} of that layer swap with pieces on the {to}.', {
          from: sideName(flow.from),
          to: sideName(flow.to),
        }),
      );
    } else {
      lines.push(
        t('Pieces on the {from} of that layer swing round to the {to}.', {
          from: sideName(flow.from),
          to: sideName(flow.to),
        }),
      );
    }
  }
  return lines;
}

/** The four face letters' meaning, for the legend. */
export const FACE_LEGEND: readonly { letter: Face; word: string }[] = [
  { letter: 'R', word: 'Right face' },
  { letter: 'L', word: 'Left face' },
  { letter: 'U', word: 'Up face (the top)' },
  { letter: 'D', word: 'Down face (the bottom)' },
  { letter: 'F', word: 'Front face' },
  { letter: 'B', word: 'Back face' },
];

/** Every symbol the tests walk through, so a new one cannot slip in untested. */
export const ALL_BASES: readonly string[] = [
  ...FACE_LETTERS,
  ...WIDE_LETTERS,
  ...SLICE_LETTERS,
  ...ROTATION_LETTERS,
];

/** The course chapter that teaches the symbols (linked from "What do these letters mean?"). */
export const SYMBOLS_PATH = '/practice/rubik/learn/rubik-symbols';
