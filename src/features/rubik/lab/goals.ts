import { isSolved, normalizeOrientation, type Cube, type Face, type Sticker } from '../domain/cube';

/**
 * Goals a learner can be asked to reach with the cube lab ("make a white cross"). Each is a
 * plain predicate over a cube state, so the course content and the tests can both use it. The
 * course holds the cube yellow on top, green in front: the first layer is the bottom (white) one.
 */
export interface Goal {
  id: string;
  /** English name, translated where it is shown. */
  label: string;
  test: (cube: Cube) => boolean;
}

const FACE_OF_NORMAL = new Map<string, Face>([
  ['0,1,0', 'U'],
  ['0,-1,0', 'D'],
  ['1,0,0', 'R'],
  ['-1,0,0', 'L'],
  ['0,0,1', 'F'],
  ['0,0,-1', 'B'],
]);

const faceOfNormal = (s: Sticker): Face => FACE_OF_NORMAL.get(s.normal.join(',')) as Face;

/** The sticker sits on the face whose centre has its colour. */
const home = (s: Sticker) => s.color === faceOfNormal(s);

const zeros = (s: Sticker) => s.pos.filter((c) => c === 0).length;
const isEdge = (s: Sticker) => zeros(s) === 1;
const isCorner = (s: Sticker) => zeros(s) === 0;

/** Holds the cube so every centre is on its own face (undoes x, y, z and slice moves). */
export function upright(cube: Cube): Cube {
  return normalizeOrientation(cube) ?? cube;
}

const allHome = (cube: Cube, layer: (s: Sticker) => boolean) => cube.filter(layer).every(home);

const bottomLayer = (s: Sticker) => s.pos[1] === -1;
const lowerTwo = (s: Sticker) => s.pos[1] <= 0;

const daisy = (cube: Cube) =>
  cube
    .filter((s) => isEdge(s) && s.pos[1] === 1 && s.normal[1] === 1)
    .every((s) => s.color === 'D');

const crossOnBottom = (cube: Cube) => allHome(cube, (s) => bottomLayer(s) && !isCorner(s));
const firstLayer = (cube: Cube) => allHome(cube, bottomLayer);
const twoLayers = (cube: Cube) => allHome(cube, lowerTwo);

const topCross = (cube: Cube) =>
  twoLayers(cube) &&
  cube
    .filter((s) => isEdge(s) && s.pos[1] === 1 && s.normal[1] === 1)
    .every((s) => s.color === 'U');

const topFace = (cube: Cube) =>
  twoLayers(cube) && cube.filter((s) => s.normal[1] === 1).every((s) => s.color === 'U');

const topEdgesPlaced = (cube: Cube) =>
  topCross(cube) && allHome(cube, (s) => s.pos[1] === 1 && isEdge(s));

/** Every top corner sits in the slot that matches its colours (it may still be twisted). */
const topCornersPlaced = (cube: Cube) => {
  if (!twoLayers(cube)) return false;
  const byPos = new Map<string, { want: Set<Face>; have: Set<Face> }>();
  for (const s of cube) {
    if (!isCorner(s) || s.pos[1] !== 1) continue;
    const key = s.pos.join(',');
    const entry = byPos.get(key) ?? { want: new Set<Face>(), have: new Set<Face>() };
    entry.want.add(faceOfNormal(s));
    entry.have.add(s.color);
    byPos.set(key, entry);
  }
  return [...byPos.values()].every(
    ({ want, have }) => want.size === have.size && [...want].every((f) => have.has(f)),
  );
};

export const GOALS: Readonly<Record<string, Goal>> = Object.fromEntries(
  (
    [
      { id: 'daisy', label: 'a daisy (four white edges around the yellow centre)', test: daisy },
      {
        id: 'cross-on-bottom',
        label: 'a white cross on the bottom, matching the side centres',
        test: crossOnBottom,
      },
      { id: 'first-layer-solved', label: 'the bottom layer solved', test: firstLayer },
      { id: 'f2l-solved', label: 'the bottom two layers solved', test: twoLayers },
      { id: 'top-cross', label: 'a yellow cross on top', test: topCross },
      { id: 'top-face-solved', label: 'the whole top face yellow', test: topFace },
      { id: 'top-edges-placed', label: 'the top edges in their places', test: topEdgesPlaced },
      {
        id: 'top-corners-placed',
        label: 'the top corners in their places',
        test: topCornersPlaced,
      },
      { id: 'solved', label: 'the cube solved', test: isSolved },
    ] satisfies Goal[]
  ).map((g) => [g.id, g]),
);

export function isKnownGoal(id: string): boolean {
  return id in GOALS;
}

/** Does this cube (held any way) reach the goal? Unknown goal ids never match. */
export function checkGoal(id: string, cube: Cube): boolean {
  const goal = GOALS[id];
  if (!goal) return false;
  if (id === 'solved') return isSolved(cube);
  return goal.test(upright(cube));
}

/** Stages in solving order, for "you have done these so far" summaries. */
export const STAGES: readonly string[] = [
  'cross-on-bottom',
  'first-layer-solved',
  'f2l-solved',
  'top-cross',
  'top-face-solved',
  'top-edges-placed',
  'solved',
];
