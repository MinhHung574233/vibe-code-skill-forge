import { applyAlgorithm, type Cube, type Face } from '../domain/cube';
import { checkGoal } from '../lab/goals';
import { slot, stickersAt } from '../lab/testKit';
import { METHOD } from './beginnerMethod';

/**
 * The last-layer steps of the beginner method written as procedures a person follows ("turn
 * until..., hold..., repeat..."), so tests can run them on many cubes and prove they finish.
 * Holding the cube a different way is a `y` turn of the whole cube. Used by tests only.
 */
export interface Run {
  cube: Cube;
  /** Every move made, including the holds. */
  moves: string[];
  /** How many times the main algorithm of the step was used. */
  repeats: number;
}

const HOLDS = ['', 'y', 'y2', "y'"] as const;
const SIDES = ['F', 'R', 'B', 'L'] as const;

const normalKey: Record<Face, string> = {
  U: '0,1,0',
  D: '0,-1,0',
  R: '1,0,0',
  L: '-1,0,0',
  F: '0,0,1',
  B: '0,0,-1',
};

const centreColor = (cube: Cube, face: Face): Face =>
  (
    cube.find((s) => s.pos.join() === normalKey[face] && s.normal.join() === normalKey[face]) as {
      color: Face;
    }
  ).color;

const run = (cube: Cube, moves: string): Cube =>
  moves.trim() ? applyAlgorithm(cube, moves) : cube;

/** Which top edges show the top colour on top, as a string of side letters, e.g. `BL`. */
export function topEdgesUp(cube: Cube): string {
  const up = centreColor(cube, 'U');
  return SIDES.filter((f) =>
    stickersAt(cube, slot('U', f)).some((s) => s.normal.join() === normalKey.U && s.color === up),
  ).join('');
}

/** Which top edges already match the centre beside them, as side letters. */
export function topEdgesMatching(cube: Cube): string {
  return SIDES.filter((f) => {
    const side = stickersAt(cube, slot('U', f)).find((s) => s.normal.join() !== normalKey.U);
    return side !== undefined && side.color === centreColor(cube, f);
  }).join('');
}

/** Which top corners sit in the right place (their colours match the three faces), by side. */
export function topCornersPlaced(cube: Cube): string {
  return ['FR', 'BR', 'BL', 'FL']
    .filter((pair) => {
      const [a, b] = pair.split('') as [Face, Face];
      const want = [centreColor(cube, 'U'), centreColor(cube, a), centreColor(cube, b)].sort();
      const have = stickersAt(cube, slot('U', a, b))
        .map((s) => s.color)
        .sort();
      return want.join() === have.join();
    })
    .join(',');
}

/** The colour of the sticker on top of the front-right top corner. */
const cornerUpColor = (cube: Cube): Face =>
  (
    stickersAt(cube, slot('U', 'F', 'R')).find((s) => s.normal.join() === normalKey.U) as {
      color: Face;
    }
  ).color;

/** Step: the yellow cross. Dot: once. L: hold it at back-left. Line: hold it left to right. */
export function makeTopCross(start: Cube): Run {
  let cube = start;
  const moves: string[] = [];
  let repeats = 0;
  for (let guard = 0; guard < 6; guard++) {
    const pattern = topEdgesUp(cube);
    if (pattern.length === 4) break;
    let hold = '';
    if (pattern.length === 2) {
      const wanted = ['BL', 'RL']; // L at back-left, line left-right
      const found = HOLDS.find((h) => wanted.includes(topEdgesUp(run(cube, h))));
      hold = found ?? '';
    }
    const text = `${hold} ${METHOD.topCross}`.trim();
    moves.push(text);
    cube = run(cube, text);
    repeats++;
  }
  return { cube, moves, repeats };
}

/** Step: place the top edges. Turn the top until two match; hold a matching pair at back-right. */
export function placeTopEdges(start: Cube): Run {
  let cube = start;
  const moves: string[] = [];
  let repeats = 0;
  for (let guard = 0; guard < 5; guard++) {
    // Turn the top layer to match as many edges as possible.
    const turns = ['', 'U', 'U2', "U'"];
    let best = '';
    let bestCount = -1;
    for (const turn of turns) {
      const count = topEdgesMatching(run(cube, turn)).length;
      if (count > bestCount) {
        bestCount = count;
        best = turn;
      }
    }
    if (best) {
      moves.push(best);
      cube = run(cube, best);
    }
    if (bestCount === 4) break;
    let hold = '';
    if (bestCount === 2) {
      const found = HOLDS.find((h) => {
        const m = topEdgesMatching(run(cube, h));
        return m === 'RB';
      });
      hold = found ?? '';
    }
    const text = `${hold} ${METHOD.edgeSwap}`.trim();
    moves.push(text);
    cube = run(cube, text);
    repeats++;
  }
  return { cube, moves, repeats };
}

/** Step: place the top corners. Hold a corner that is already right at front-right and cycle. */
export function placeTopCorners(start: Cube): Run {
  let cube = start;
  const moves: string[] = [];
  let repeats = 0;
  for (let guard = 0; guard < 5; guard++) {
    const placed = topCornersPlaced(cube).split(',').filter(Boolean);
    if (placed.length === 4) break;
    let hold = '';
    if (placed.length === 1) {
      const found = HOLDS.find((h) => topCornersPlaced(run(cube, h)).split(',').includes('FR'));
      hold = found ?? '';
    }
    const text = `${hold} ${METHOD.cornerCycle}`.trim();
    moves.push(text);
    cube = run(cube, text);
    repeats++;
  }
  return { cube, moves, repeats };
}

/** Step: twist the corners. Repeat until yellow is on top, turn U, next corner. */
export function twistTopCorners(start: Cube): Run & { repeatsPerCorner: number[] } {
  let cube = start;
  const moves: string[] = [];
  const repeatsPerCorner: number[] = [];
  for (let corner = 0; corner < 4; corner++) {
    let n = 0;
    while (cornerUpColor(cube) !== centreColor(cube, 'U') && n < 6) {
      cube = run(cube, METHOD.cornerTwist);
      moves.push(METHOD.cornerTwist);
      n++;
    }
    repeatsPerCorner.push(n);
    cube = run(cube, 'U');
    moves.push('U');
  }
  return { cube, moves, repeats: repeatsPerCorner.reduce((a, b) => a + b, 0), repeatsPerCorner };
}

/** All the last-layer steps, in order, from a cube whose bottom two layers are solved. */
export function finishLastLayer(start: Cube): {
  cube: Cube;
  moves: string[];
  solved: boolean;
} {
  const a = makeTopCross(start);
  const b = placeTopEdges(a.cube);
  const c = placeTopCorners(b.cube);
  const d = twistTopCorners(c.cube);
  return {
    cube: d.cube,
    moves: [...a.moves, ...b.moves, ...c.moves, ...d.moves],
    solved: checkGoal('solved', d.cube),
  };
}
