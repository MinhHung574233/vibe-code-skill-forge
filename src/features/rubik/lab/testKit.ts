import { applyAlgorithm, solvedCube, type Cube, type Face, type Sticker } from '../domain/cube';
import { seededRandom } from '../domain/scramble';

/**
 * Helpers for tests that prove the course. They build named starting positions on the 54-sticker
 * simulator (by moves, or by turning one piece in place) and look at single pieces. Not used by
 * the app itself.
 */
export type Vec = readonly [number, number, number];

export const NORMAL: Record<Face, Vec> = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  R: [1, 0, 0],
  L: [-1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

const key = (v: Vec) => v.join(',');
const sameVec = (a: Vec, b: Vec) => key(a) === key(b);

export function faceOfNormal(n: Vec): Face {
  for (const [face, vec] of Object.entries(NORMAL) as [Face, Vec][]) {
    if (sameVec(vec, n)) return face;
  }
  throw new Error(`not a face normal: ${key(n)}`);
}

/** The position of a piece from the faces it touches: `['U','F']` is the UF edge. */
export function slot(...faces: Face[]): Vec {
  const out: [number, number, number] = [0, 0, 0];
  for (const f of faces) {
    const n = NORMAL[f];
    out[0] += n[0];
    out[1] += n[1];
    out[2] += n[2];
  }
  return out;
}

/** The stickers of the piece at a position. */
export function stickersAt(cube: Cube, pos: Vec): Sticker[] {
  return cube.filter((s) => sameVec(s.pos, pos));
}

/** The colours of a piece, sorted, as a string such as `DFR`. */
export function pieceColors(stickers: readonly Sticker[]): string {
  return stickers
    .map((s) => s.color)
    .sort()
    .join('');
}

/** Where the piece with exactly these colours is now (its position). */
export function findPiece(cube: Cube, ...colors: Face[]): Vec {
  const want = [...colors].sort().join('');
  const first = cube.find(
    (s) => s.color === colors[0] && pieceColors(stickersAt(cube, s.pos)) === want,
  );
  if (!first) throw new Error(`no piece ${want}`);
  return first.pos;
}

/** The face the sticker of this colour on this piece is facing. */
export function facing(cube: Cube, piece: Vec, color: Face): Face {
  const s = stickersAt(cube, piece).find((x) => x.color === color);
  if (!s) throw new Error('no such sticker');
  return faceOfNormal(s.normal);
}

/** A piece is solved when each of its stickers faces the face of that colour. */
export function pieceSolved(cube: Cube, ...faces: Face[]): boolean {
  return stickersAt(cube, slot(...faces)).every((s) => faceOfNormal(s.normal) === s.color);
}

const rotateY = (v: Vec, quarter: number): Vec => {
  let out = v;
  for (let i = 0; i < ((quarter % 4) + 4) % 4; i++) out = [out[2], out[1], -out[0]];
  return out;
};

/** Flips one edge in place (its two stickers swap faces). */
export function flipEdge(cube: Cube, edgeSlot: Vec): Cube {
  const pieces = stickersAt(cube, edgeSlot);
  if (pieces.length !== 2) throw new Error('not an edge');
  const [a, b] = pieces as [Sticker, Sticker];
  return cube.map((s) =>
    s === a ? { ...s, color: b.color } : s === b ? { ...s, color: a.color } : s,
  );
}

/**
 * Twists one corner in place by k thirds of a turn. The stickers' colours move round the corner
 * in the same sense (clockwise seen from outside) for every corner, so the twists of all eight
 * corners must add up to a multiple of 3 for a legal cube.
 */
export function twistCorner(cube: Cube, cornerSlot: Vec, k: number): Cube {
  const pieces = stickersAt(cube, cornerSlot);
  if (pieces.length !== 3) throw new Error('not a corner');
  const [sx, sy, sz] = cornerSlot;
  const byAxis = (axis: 0 | 1 | 2) => pieces.find((s) => s.normal[axis] !== 0) as Sticker;
  const order =
    sx * sy * sz > 0 ? [byAxis(0), byAxis(1), byAxis(2)] : [byAxis(0), byAxis(2), byAxis(1)];
  const colors = order.map((s) => s.color);
  return cube.map((s) => {
    const i = order.indexOf(s);
    return i < 0 ? s : { ...s, color: colors[(i + k + 3) % 3] as Face };
  });
}

/** Moves the piece at slot `from` to slot `to` on the top layer by turning only that piece. */
export function transplantTop(cube: Cube, moves: readonly (readonly [Vec, number])[]): Cube {
  // Each entry: a piece slot and how many quarter turns (about the up axis) to carry it.
  const turned = new Map<Sticker, number>();
  for (const [from, quarter] of moves) {
    for (const s of stickersAt(cube, from)) turned.set(s, quarter);
  }
  return cube.map((s) => {
    const q = turned.get(s);
    return q === undefined ? s : { ...s, pos: rotateY(s.pos, q), normal: rotateY(s.normal, q) };
  });
}

/** A solved cube with moves applied. */
export const fromMoves = (moves: string): Cube =>
  moves.trim() ? applyAlgorithm(solvedCube(), moves) : solvedCube();

/** Moves that keep the bottom two layers solved: top-layer turns and last-layer algorithms. */
export const LAST_LAYER_TOOLS: readonly string[] = [
  'U',
  "U'",
  'U2',
  "R U R' U R U2 R'",
  "R U R' U R U2 R' U",
  "U R U' L' U R' U' L",
  "F R U R' U' F'",
  "F U R U' R' F'",
  "R U R' U' R' F R2 U' R' U' R U R' F'",
  "R U' R U R U R U' R' U' R2",
  "R2 U R U R' U' R' U' R' U R'",
  "R' U R' U' R' U' R' U R U R2",
];

/** A random cube with the bottom two layers solved and a shuffled last layer. */
export function randomLastLayer(random: () => number): Cube {
  let cube = solvedCube();
  const count = 4 + Math.floor(random() * 6);
  for (let i = 0; i < count; i++) {
    const tool = LAST_LAYER_TOOLS[Math.floor(random() * LAST_LAYER_TOOLS.length)] as string;
    cube = applyAlgorithm(cube, tool);
  }
  return cube;
}

export { seededRandom };
