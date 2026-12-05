import { afterEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { applyMove, parseAlgorithm, solvedCube, type Face } from '../domain/cube';
import {
  ALL_BASES,
  describeMove,
  flowFor,
  FOLLOWS,
  moveLabel,
  parseToken,
  tokenize,
  type Amount,
} from './notation';

afterEach(() => setLanguagePreference('en'));

const NORMAL: Record<Face, readonly [number, number, number]> = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  R: [1, 0, 0],
  L: [-1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

const AMOUNTS: [string, Amount][] = [
  ['', 1],
  ["'", -1],
  ['2', 2],
];

/** The face a layer turns about (the layer's own side). Slices and rotations have none. */
const LAYER_SIDE: Record<string, Face | undefined> = {
  U: 'U',
  D: 'D',
  L: 'L',
  R: 'R',
  F: 'F',
  B: 'B',
  u: 'U',
  d: 'D',
  l: 'L',
  r: 'R',
  f: 'F',
  b: 'B',
};

describe('symbol explanations match the simulator', () => {
  for (const base of ALL_BASES) {
    for (const [suffix, amount] of AMOUNTS) {
      const token = base + suffix;
      it(`${token}: the pieces move as described`, () => {
        const parsed = parseToken(token);
        expect(parsed).not.toBeNull();
        const flow = flowFor(base, amount);
        expect(flow).not.toBeNull();
        const { from, to } = flow as { from: Face; to: Face };
        const move = (parseAlgorithm(token) as ReturnType<typeof parseAlgorithm> & object)[0]!;
        const solved = solvedCube();
        const after = applyMove(solved, move);
        const side = LAYER_SIDE[base];
        // The sticker that starts on the `from` side of the turning layer (a face sticker of the
        // edge beside the layer's face, or the middle piece for slices and rotations).
        const wanted = side
          ? [
              NORMAL[side][0] + NORMAL[from][0],
              NORMAL[side][1] + NORMAL[from][1],
              NORMAL[side][2] + NORMAL[from][2],
            ]
          : [...NORMAL[from]];
        const index = solved.findIndex(
          (s) => s.pos.join() === wanted.join() && s.normal.join() === NORMAL[from].join(),
        );
        expect(index).toBeGreaterThanOrEqual(0);
        expect(after[index]?.normal.join()).toBe(NORMAL[to].join());
        // ...and its colour is unchanged: it is the same sticker, now facing a new side.
        expect(after[index]?.color).toBe(from);
      });
    }
  }

  it('turning a face never moves its own centre', () => {
    for (const face of ['U', 'D', 'L', 'R', 'F', 'B'] as const) {
      for (const [suffix] of AMOUNTS) {
        const after = applyMove(solvedCube(), (parseAlgorithm(face + suffix) ?? [])[0]!);
        const i = solvedCube().findIndex(
          (s) => s.pos.join() === NORMAL[face].join() && s.normal.join() === NORMAL[face].join(),
        );
        expect(after[i]?.pos.join()).toBe(NORMAL[face].join());
        expect(after[i]?.normal.join()).toBe(NORMAL[face].join());
      }
    }
  });

  it('counts the stickers each kind of turn moves', () => {
    const count = (token: string) => {
      const solved = solvedCube();
      const after = applyMove(solved, (parseAlgorithm(token) ?? [])[0]!);
      return after.filter(
        (s, i) =>
          s.pos.join() !== solved[i]!.pos.join() || s.normal.join() !== solved[i]!.normal.join(),
      ).length;
    };
    expect(count('R')).toBe(20); // 8 on the face (not its centre) and 12 on the sides
    expect(count('r')).toBe(32); // plus the 12 on the middle layer
    expect(count('M')).toBe(12);
    expect(count('x')).toBe(52); // everything except the two centres on the turning axis
  });

  it('slices and rotations turn the same way as the face the text names', () => {
    // A sticker in the slice (or a wide/rotation layer) goes where the same sticker in the
    // named face's layer goes: compare the top sticker of each layer.
    const topGoes = (token: string, x: number, z: number) => {
      const solved = solvedCube();
      const after = applyMove(solved, (parseAlgorithm(token) ?? [])[0]!);
      const i = solved.findIndex(
        (s) => s.pos.join() === [x, 1, z].join() && s.normal.join() === '0,1,0',
      );
      return after[i]?.normal.join();
    };
    expect(topGoes('M', 0, 0)).toBe(topGoes('L', -1, 0)); // M follows L
    expect(topGoes('x', 0, 0)).toBe(topGoes('R', 1, 0));
    const frontGoes = (token: string, y: number) => {
      const solved = solvedCube();
      const after = applyMove(solved, (parseAlgorithm(token) ?? [])[0]!);
      const i = solved.findIndex(
        (s) => s.pos.join() === [0, y, 1].join() && s.normal.join() === '0,0,1',
      );
      return after[i]?.normal.join();
    };
    expect(frontGoes('E', 0)).toBe(frontGoes('D', -1)); // E follows D
    expect(frontGoes('y', 0)).toBe(frontGoes('U', 1));
    const topGoesZ = (token: string, z: number) => {
      const solved = solvedCube();
      const after = applyMove(solved, (parseAlgorithm(token) ?? [])[0]!);
      const i = solved.findIndex(
        (s) => s.pos.join() === [0, 1, z].join() && s.normal.join() === '0,1,0',
      );
      return after[i]?.normal.join();
    };
    expect(topGoesZ('S', 0)).toBe(topGoesZ('F', 1)); // S follows F
    expect(topGoesZ('z', 0)).toBe(topGoesZ('F', 1));
    for (const base of Object.keys(FOLLOWS)) expect(FOLLOWS[base]).toBeDefined();
  });
});

describe('describeMove', () => {
  it('opens with the headline the learner expects for R', () => {
    const lines = describeMove('R');
    expect(lines[0]).toContain('R: turn the right face a quarter turn clockwise');
    expect(lines.length).toBeGreaterThanOrEqual(2);
  });

  it('explains the tick and the 2', () => {
    expect(describeMove("U'")[0]).toMatch(/counter-clockwise/);
    expect(describeMove('F2')[0]).toMatch(/half turn/);
  });

  it('covers every kind of symbol, and says so politely for nonsense', () => {
    for (const base of ALL_BASES) {
      for (const [suffix] of AMOUNTS) {
        const lines = describeMove(base + suffix);
        expect(lines.length).toBeGreaterThanOrEqual(2);
        for (const line of lines) expect(line).not.toMatch(/\{\w+\}/);
      }
    }
    expect(describeMove('Q')[0]).toMatch(/not a cube move/);
    expect(parseToken('R3')).toBeNull();
  });

  it('gives each chip a spoken name and splits algorithms on spaces', () => {
    expect(moveLabel("R'")).toBe('right face, counter-clockwise');
    expect(tokenize("  R U   R' ")).toEqual(['R', 'U', "R'"]);
  });
});
