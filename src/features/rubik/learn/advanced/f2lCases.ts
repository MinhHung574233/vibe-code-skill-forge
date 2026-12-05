import { applyAlgorithm, solvedCube, type Cube, type Sticker } from '../../domain/cube';

/**
 * Basic F2L (first two layers) cases for the FRONT-RIGHT slot, with the cross on the bottom.
 * Each case lists what the learner sees (`corner` and `edge` facts), the moves that build the
 * case from a solved cube (`setup`), and the insert that solves the pair (`solution`). The facts
 * are checked against the cube simulator in tests, so the descriptions cannot drift from the
 * moves.
 */
export type Facing = 'up' | 'down' | 'front' | 'back' | 'right' | 'left';

export interface F2LCase {
  id: string;
  /** What the learner sees, in plain English (translated where shown). */
  look: string;
  /** Moves from a SOLVED cube that create the case. */
  setup: string;
  /** The insert that puts the corner and its edge into the front-right slot. */
  solution: string;
  /** Where the slot's corner is and which way its bottom-colour sticker faces. */
  corner: { at: 'UFR' | 'UFL' | 'UBR' | 'UBL'; crossFaces: Facing };
  /** Where the slot's edge is and which way its front-colour sticker faces. */
  edge: { at: 'UF' | 'UR' | 'UB' | 'UL'; frontFaces: Facing };
}

export const F2L_CASES: readonly F2LCase[] = [
  {
    id: 'f2l-1',
    look: 'Corner at the top front-right, its bottom-colour sticker facing right. The edge is at the back.',
    setup: "U R U' R'",
    solution: "R U R'",
    corner: { at: 'UFR', crossFaces: 'right' },
    edge: { at: 'UB', frontFaces: 'up' },
  },
  {
    id: 'f2l-2',
    look: 'Corner at the top front-left, its bottom-colour sticker facing left. The edge is at the front.',
    setup: "U R U R'",
    solution: "R U' R'",
    corner: { at: 'UFL', crossFaces: 'left' },
    edge: { at: 'UF', frontFaces: 'up' },
  },
  {
    id: 'f2l-3',
    look: 'Corner at the top front-right, its bottom-colour sticker facing front. The edge is on the left.',
    setup: "U F' U F",
    solution: "F' U' F",
    corner: { at: 'UFR', crossFaces: 'front' },
    edge: { at: 'UL', frontFaces: 'left' },
  },
  {
    id: 'f2l-4',
    look: 'Corner at the top back-right, its bottom-colour sticker facing back. The edge is on the right.',
    setup: "U F' U' F",
    solution: "F' U F",
    corner: { at: 'UBR', crossFaces: 'back' },
    edge: { at: 'UR', frontFaces: 'right' },
  },
  {
    id: 'f2l-5',
    look: 'Corner at the top front-right, its bottom-colour sticker facing front. The edge is on the right.',
    setup: "U R U R' U'",
    solution: "U R U' R'",
    corner: { at: 'UFR', crossFaces: 'front' },
    edge: { at: 'UR', frontFaces: 'up' },
  },
  {
    id: 'f2l-6',
    look: 'Corner at the top front-left, its bottom-colour sticker facing front. The edge is on the right.',
    setup: "U R U' R' U",
    solution: "U' R U R'",
    corner: { at: 'UFL', crossFaces: 'front' },
    edge: { at: 'UR', frontFaces: 'up' },
  },
  {
    id: 'f2l-7',
    look: 'Corner at the top front-left, its bottom-colour sticker facing left. The edge is at the back.',
    setup: "U F' U F U",
    solution: "U' F' U' F",
    corner: { at: 'UFL', crossFaces: 'left' },
    edge: { at: 'UB', frontFaces: 'back' },
  },
  {
    id: 'f2l-8',
    look: 'Corner at the top back-right, its bottom-colour sticker facing right. The edge is at the front.',
    setup: "U F' U F U'",
    solution: "U F' U' F",
    corner: { at: 'UBR', crossFaces: 'right' },
    edge: { at: 'UF', frontFaces: 'front' },
  },
  {
    id: 'f2l-9',
    look: 'Corner at the top back-left, its bottom-colour sticker facing back. The edge is on the left.',
    setup: "U R U2 R'",
    solution: "R U2 R'",
    corner: { at: 'UBL', crossFaces: 'back' },
    edge: { at: 'UL', frontFaces: 'up' },
  },
  {
    id: 'f2l-10',
    look: 'Corner at the top back-left, its bottom-colour sticker facing left. The edge is at the back.',
    setup: "U F' U2 F",
    solution: "F' U2 F",
    corner: { at: 'UBL', crossFaces: 'left' },
    edge: { at: 'UB', frontFaces: 'back' },
  },
];

// ---- Reading a cube (used by the tests and by anything that needs to check a case) -------------

const FACING: Record<string, Facing> = {
  '0,1,0': 'up',
  '0,-1,0': 'down',
  '0,0,1': 'front',
  '0,0,-1': 'back',
  '1,0,0': 'right',
  '-1,0,0': 'left',
};

const FACE_NORMAL: Record<string, string> = {
  U: '0,1,0',
  D: '0,-1,0',
  F: '0,0,1',
  B: '0,0,-1',
  R: '1,0,0',
  L: '-1,0,0',
};

/** The stickers of the piece made of exactly these face colours (e.g. ['D', 'F', 'R']). */
function piece(cube: Cube, colours: readonly string[]): Sticker[] {
  const byPos = new Map<string, Sticker[]>();
  for (const s of cube) byPos.set(s.pos.join(), [...(byPos.get(s.pos.join()) ?? []), s]);
  for (const stickers of byPos.values()) {
    if (
      stickers.length === colours.length &&
      colours.every((c) => stickers.some((s) => s.color === c))
    ) {
      return stickers;
    }
  }
  return [];
}

const isHome = (stickers: readonly Sticker[]) =>
  stickers.length > 0 && stickers.every((s) => s.normal.join() === FACE_NORMAL[s.color]);

function name(pos: readonly number[]): string {
  const [x, y, z] = pos as [number, number, number];
  return (
    (y === 1 ? 'U' : y === -1 ? 'D' : '') +
    (z === 1 ? 'F' : z === -1 ? 'B' : '') +
    (x === 1 ? 'R' : x === -1 ? 'L' : '')
  );
}

export interface SlotReading {
  corner: { at: string; crossFaces: Facing };
  edge: { at: string; frontFaces: Facing };
  /** The four bottom edges are solved (the cross). */
  crossIntact: boolean;
  /** The other three F2L slots (corner and edge each) are solved. */
  otherSlotsIntact: boolean;
  /** The front-right corner and its edge are both solved. */
  pairSolved: boolean;
}

/** Reads the front-right slot of a cube held with the cross on the bottom (home orientation). */
export function readSlot(cube: Cube): SlotReading {
  const corner = piece(cube, ['D', 'F', 'R']);
  const edge = piece(cube, ['F', 'R']);
  const cornerCross = corner.find((s) => s.color === 'D');
  const edgeFront = edge.find((s) => s.color === 'F');
  return {
    corner: {
      at: name(corner[0]?.pos ?? [0, 0, 0]),
      crossFaces: FACING[cornerCross?.normal.join() ?? ''] ?? 'up',
    },
    edge: {
      at: name(edge[0]?.pos ?? [0, 0, 0]),
      frontFaces: FACING[edgeFront?.normal.join() ?? ''] ?? 'up',
    },
    crossIntact: [
      ['D', 'F'],
      ['D', 'R'],
      ['D', 'B'],
      ['D', 'L'],
    ].every((p) => isHome(piece(cube, p))),
    otherSlotsIntact: [
      ['D', 'B', 'R'],
      ['D', 'F', 'L'],
      ['D', 'B', 'L'],
      ['B', 'R'],
      ['F', 'L'],
      ['B', 'L'],
    ].every((p) => isHome(piece(cube, p))),
    pairSolved: isHome(corner) && isHome(edge),
  };
}

/** The cube a learner sees for a case: solved, then `setup`. */
export function f2lCaseCube(c: F2LCase): Cube {
  return applyAlgorithm(solvedCube(), c.setup);
}
