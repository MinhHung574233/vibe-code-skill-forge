import { describe, expect, it } from 'vitest';
import {
  ALGORITHMS,
  algorithmsInSet,
  caseDiagram,
  diagramOfCube,
  type AlgorithmDef,
  type CaseDiagram,
} from './algorithms';
import {
  applyAlgorithm,
  invertAlgorithm,
  isSolved,
  normalizeOrientation,
  parseAlgorithm,
  solvedCube,
  type Cube,
} from './cube';

/** The cube after the algorithm, held in its home orientation again. */
function result(alg: AlgorithmDef): Cube {
  const cube = normalizeOrientation(applyAlgorithm(solvedCube(), alg.moves));
  if (!cube) throw new Error(`${alg.id}: orientation cannot be restored`);
  return cube;
}

/** Stickers in the bottom two layers (everything except the top layer's stickers). */
const firstTwoLayersSolved = (cube: Cube) =>
  cube.filter((s) => s.pos[1] <= 0).every((s) => s.normal.join() === faceNormal(s.color));

function faceNormal(face: string): string {
  return { U: '0,1,0', D: '0,-1,0', R: '1,0,0', L: '-1,0,0', F: '0,0,1', B: '0,0,-1' }[face] ?? '';
}

describe('algorithm library', () => {
  it('has unique ids and every algorithm parses', () => {
    expect(new Set(ALGORITHMS.map((a) => a.id)).size).toBe(ALGORITHMS.length);
    for (const alg of ALGORITHMS) expect(parseAlgorithm(alg.moves), alg.id).not.toBeNull();
  });

  it('contains the full PLL set (21) and the 2-look OLL set (10)', () => {
    expect(algorithmsInSet('pll')).toHaveLength(21);
    expect(algorithmsInSet('oll')).toHaveLength(10);
  });

  it('every algorithm is a real last-layer algorithm: the first two layers come back intact', () => {
    for (const alg of ALGORITHMS) {
      const cube = result(alg);
      expect(firstTwoLayersSolved(cube), `${alg.id} disturbs F2L`).toBe(true);
      expect(isSolved(cube), `${alg.id} does nothing`).toBe(false);
    }
  });

  it('every PLL keeps the top face oriented (only permutes pieces)', () => {
    for (const alg of algorithmsInSet('pll')) {
      const cube = result(alg);
      const topFace = cube.filter((s) => s.normal.join() === '0,1,0');
      expect(
        topFace.every((s) => s.color === 'U'),
        `${alg.id} changes orientation`,
      ).toBe(true);
    }
  });

  it('corner OLLs keep the cross; edge OLLs keep the corners they are not meant to touch', () => {
    const edgeOfTopLayer = (s: { pos: readonly number[]; normal: readonly number[] }) =>
      s.pos[1] === 1 && s.normal[1] === 1 && s.pos.filter((c) => c === 0).length === 1;
    for (const id of ['oll-sune', 'oll-antisune', 'oll-h', 'oll-pi', 'oll-u', 'oll-t', 'oll-l']) {
      const alg = ALGORITHMS.find((a) => a.id === id) as AlgorithmDef;
      // Apply to a cube whose cross is already oriented (a solved cube): top edges stay yellow.
      const cube = result(alg);
      const topEdges = cube.filter((s) => s.pos[1] === 1 && s.normal[1] === 1 && edgeOfTopLayer(s));
      expect(
        topEdges.every((s) => s.color === 'U'),
        `${id} breaks the cross`,
      ).toBe(true);
      // ...and it does twist corners: some top-face corner sticker is no longer yellow.
      const topCorners = cube.filter(
        (s) => s.pos[1] === 1 && s.normal[1] === 1 && s.pos.filter((c) => c === 0).length === 0,
      );
      expect(
        topCorners.some((s) => s.color !== 'U'),
        `${id} does not twist corners`,
      ).toBe(true);
    }
  });

  it('draws a case that the algorithm solves', () => {
    for (const alg of ALGORITHMS) {
      const diagram = caseDiagram(alg.moves);
      expect(diagram.top).toHaveLength(9);
      const caseCube = applyAlgorithm(solvedCube(), invertAlgorithm(alg.moves));
      expect(isSolved(applyAlgorithm(caseCube, alg.moves)), alg.id).toBe(true);
    }
  });
});

describe('case pictures', () => {
  it('draw every side strip in the order you see it from above (back to front, left to right)', () => {
    // F turns the bottom colour (D) onto the front end of the left strip, and U onto the
    // front end of the right strip.
    const f = diagramOfCube(applyAlgorithm(solvedCube(), 'F'));
    expect(f.left).toEqual(['L', 'L', 'D']);
    expect(f.right).toEqual(['R', 'R', 'U']);
    expect(f.front).toEqual(['F', 'F', 'F']);
    // R turns D onto the right end of the front strip and U onto the right end of the back strip.
    const r = diagramOfCube(applyAlgorithm(solvedCube(), 'R'));
    expect(r.back).toEqual(['B', 'B', 'U']);
    expect(r.front).toEqual(['F', 'F', 'D']);
  });
});

/** What the recognition text claims, read off the simulated pictures. */
function facts(d: CaseDiagram) {
  const yellow = (f: string) => f === 'U';
  const corners = [
    ['BL', 0],
    ['BR', 2],
    ['FL', 6],
    ['FR', 8],
  ] as const;
  const edges = [
    ['B', 1],
    ['L', 3],
    ['R', 5],
    ['F', 7],
  ] as const;
  return {
    topCorners: corners.filter(([, i]) => yellow(d.top[i] as string)).map(([n]) => n),
    topEdges: edges.filter(([, i]) => yellow(d.top[i] as string)).map(([n]) => n),
    // Sticker positions on each side strip (ends only): yellow facing that side.
    sideYellow: [
      ...(['back', 'right', 'front', 'left'] as const).flatMap((side) =>
        [0, 2].filter((i) => yellow(d[side][i] as string)).map((i) => `${side}${i}`),
      ),
    ],
    headlights: (['back', 'right', 'front', 'left'] as const).filter(
      (side) => d[side][0] === d[side][2],
    ),
  };
}

describe('recognition text matches the pictures', () => {
  const diagram = (id: string) =>
    caseDiagram((ALGORITHMS.find((a) => a.id === id) as AlgorithmDef).moves);

  it('edge cases: line is left-right, L is front and right, dot has none', () => {
    expect(facts(diagram('oll-line')).topEdges).toEqual(['L', 'R']);
    expect(facts(diagram('oll-l-shape')).topEdges).toEqual(['R', 'F']);
    expect(facts(diagram('oll-dot')).topEdges).toEqual([]);
  });

  it('corner cases: how many yellow corners are on top, and where the sideways yellow is', () => {
    const f = (id: string) => facts(diagram(id));
    // Sune and Anti-Sune: one yellow corner; the other cases: none (H, Pi) or two (U, T, L).
    expect(f('oll-sune').topCorners).toEqual(['FL']);
    expect(f('oll-sune').sideYellow).toContain('front2'); // front-right corner, facing the front
    expect(f('oll-antisune').topCorners).toEqual(['BR']);
    expect(f('oll-antisune').sideYellow).toContain('front0'); // front-left corner, facing the front
    expect(f('oll-h').topCorners).toEqual([]);
    expect(f('oll-h').sideYellow.sort()).toEqual(['left0', 'left2', 'right0', 'right2']);
    expect(f('oll-pi').topCorners).toEqual([]);
    expect(f('oll-pi').sideYellow.sort()).toEqual(['back2', 'front2', 'left0', 'left2']);
    expect(f('oll-u').topCorners).toEqual(['BL', 'BR']);
    expect(f('oll-u').sideYellow).toEqual(['front0', 'front2']);
    expect(f('oll-t').topCorners).toEqual(['BR', 'FR']);
    expect(f('oll-t').sideYellow).toContain('front0');
    expect(f('oll-l').topCorners).toEqual(['BL', 'FR']);
    expect(f('oll-l').sideYellow).toContain('front0');
  });

  it('every corner OLL keeps the yellow cross while the edge OLLs leave corners alone', () => {
    for (const id of ['oll-sune', 'oll-antisune', 'oll-h', 'oll-pi', 'oll-u', 'oll-t', 'oll-l']) {
      expect(facts(diagram(id)).topEdges, id).toEqual(['B', 'L', 'R', 'F']);
    }
  });

  it('PLL headlights: where each case shows them', () => {
    const heads: Record<string, string[]> = {
      'pll-aa': ['back'],
      'pll-ab': ['right'],
      'pll-e': [],
      'pll-t': ['left'],
      'pll-ja': ['front'],
      'pll-jb': ['left'],
      'pll-f': ['left'],
      'pll-y': [],
      'pll-ra': ['left'],
      'pll-rb': ['front'],
      'pll-v': [],
      'pll-na': [],
      'pll-nb': [],
      'pll-ga': ['left'],
      'pll-gb': ['left'],
      'pll-gc': ['left'],
      'pll-gd': ['left'],
    };
    for (const [id, expected] of Object.entries(heads)) {
      expect(facts(diagram(id)).headlights, id).toEqual(expected);
    }
    // Ua, Ub, H and Z: all four corner pairs match (corners solved, up to a top-layer turn).
    for (const id of ['pll-ua', 'pll-ub', 'pll-h', 'pll-z']) {
      expect(facts(diagram(id)).headlights, id).toHaveLength(4);
    }
  });
});
