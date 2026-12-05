import { applyAlgorithm, applyMove, applyScramble, solvedCube, type Cube } from '../domain/cube';
import { generateScramble } from '../domain/scramble';

/**
 * Optimal cross solver. The cross is four edge pieces; where their cross-colour stickers sit
 * among the 24 edge-sticker positions is the whole state (about 190,000 reachable states). A
 * breadth-first search from the solved cross fills a distance table once, and a solution is
 * then read off by always stepping to a neighbour that is one move closer. Because the table
 * holds exact distances, the solution is a shortest one in the face-turn metric (R, R', R2 count
 * as one move each). Everything is derived from the cube simulator, so there are no
 * hand-written permutation tables to get wrong.
 */
const FACE_MOVES: readonly string[] = ['U', 'D', 'L', 'R', 'F', 'B'].flatMap((f) => [
  f,
  `${f}'`,
  `${f}2`,
]);

type Key = string;
const keyOf = (pos: readonly number[], normal: readonly number[]): Key =>
  `${pos.join(',')}|${normal.join(',')}`;

interface Tables {
  slotIndex: ReadonlyMap<Key, number>;
  /** perm[move][slot] = the slot a sticker in `slot` moves to. */
  perm: readonly Uint8Array[];
}

let tables: Tables | null = null;

function getTables(): Tables {
  if (tables) return tables;
  const solved = solvedCube();
  const isEdge = (pos: readonly number[]) => pos.filter((c) => c === 0).length === 1;
  const slotKeys = solved.filter((s) => isEdge(s.pos)).map((s) => keyOf(s.pos, s.normal));
  const slotIndex = new Map(slotKeys.map((k, i) => [k, i]));
  const perm = FACE_MOVES.map((text) => {
    const name = text[0] ?? 'U';
    const amount = text.length === 1 ? 1 : text[1] === "'" ? -1 : 2;
    const after = applyMove(solved, { name, amount });
    const result = new Uint8Array(slotKeys.length);
    // `after` keeps the sticker order of `solved`, so sticker j is the same sticker in both.
    solved.forEach((sticker, j) => {
      if (!isEdge(sticker.pos)) return;
      const moved = after[j];
      result[slotIndex.get(keyOf(sticker.pos, sticker.normal)) as number] = slotIndex.get(
        keyOf(moved?.pos ?? [], moved?.normal ?? []),
      ) as number;
    });
    return result;
  });
  tables = { slotIndex, perm };
  return tables;
}

const encode = (a: number, b: number, c: number, d: number) => ((a * 24 + b) * 24 + c) * 24 + d;

interface Goal {
  /** Slot of each cross piece's cross-colour sticker when the cross is solved. */
  slots: readonly [number, number, number, number];
  dist: Int8Array;
}

const goalCache = new Map<string, Goal>();

function stepState(state: number, perm: Uint8Array): number {
  const d = state % 24;
  const c = Math.floor(state / 24) % 24;
  const b = Math.floor(state / 576) % 24;
  const a = Math.floor(state / 13824);
  return encode(perm[a] as number, perm[b] as number, perm[c] as number, perm[d] as number);
}

function buildGoal(goalSlots: readonly [number, number, number, number]): Goal {
  const { perm } = getTables();
  const dist = new Int8Array(24 ** 4).fill(-1);
  const start = encode(...goalSlots);
  dist[start] = 0;
  let frontier = [start];
  for (let depth = 1; frontier.length > 0; depth++) {
    const next: number[] = [];
    for (const state of frontier) {
      for (const p of perm) {
        const n = stepState(state, p);
        if (dist[n] === -1) {
          dist[n] = depth;
          next.push(n);
        }
      }
    }
    frontier = next;
  }
  return { slots: goalSlots, dist };
}

interface CrossPieces {
  state: number;
  goalSlots: [number, number, number, number];
}

/**
 * Finds the four cross pieces of the colour on the bottom (D) centre, in the cube's current
 * orientation, plus where each belongs (beside the centre of its other colour).
 */
function readCross(cube: Cube): CrossPieces {
  const { slotIndex } = getTables();
  const centre = (f: (pos: readonly number[], normal: readonly number[]) => boolean) =>
    cube.find((s) => f(s.pos, s.normal));
  const bottom = centre((p, n) => p.join() === '0,-1,0' && n.join() === '0,-1,0');
  if (!bottom) throw new Error('cross solver: no bottom centre');
  const crossColour = bottom.color;

  // Each cross edge: the cubie (by position) holding a sticker of the cross colour.
  const edgeStickers = cube.filter((s) => s.pos.filter((c) => c === 0).length === 1);
  const pieces = edgeStickers
    .filter((s) => s.color === crossColour)
    .map((own) => {
      const partner = edgeStickers.find(
        (o) => o !== own && o.pos.join() === own.pos.join() && o.color !== crossColour,
      );
      if (!partner) throw new Error('cross solver: edge without a partner sticker');
      return { own, partnerColour: partner.color };
    })
    // A fixed piece order (by partner colour) so the goal tuple is the same for every scramble.
    .sort((a, b) => (a.partnerColour < b.partnerColour ? -1 : 1));
  if (pieces.length !== 4) throw new Error('cross solver: expected four cross edges');

  const slots: number[] = [];
  const goals: number[] = [];
  for (const piece of pieces) {
    slots.push(slotIndex.get(keyOf(piece.own.pos, piece.own.normal)) as number);
    const side = cube.find(
      (s) =>
        s.pos.filter((c) => c === 0).length === 2 &&
        s.pos[1] === 0 &&
        s.color === piece.partnerColour,
    );
    if (!side) throw new Error('cross solver: no side centre');
    // The cross-colour sticker belongs on the bottom, in the cubie next to that side centre.
    goals.push(slotIndex.get(keyOf([side.pos[0], -1, side.pos[2]], [0, -1, 0])) as number);
  }
  return {
    state: encode(slots[0] as number, slots[1] as number, slots[2] as number, slots[3] as number),
    goalSlots: goals as [number, number, number, number],
  };
}

function goalFor(goalSlots: readonly [number, number, number, number]): Goal {
  const key = goalSlots.join(',');
  let goal = goalCache.get(key);
  if (!goal) {
    goal = buildGoal(goalSlots);
    goalCache.set(key, goal);
  }
  return goal;
}

/**
 * A shortest move sequence that solves the cross on the BOTTOM face (the colour of the bottom
 * centre goes on the bottom, each edge next to its own side centre). The cube must be held with
 * the cross colour on the bottom. Returns the moves as text (empty when the cross is solved).
 */
export function solveCross(cube: Cube): string {
  const { state, goalSlots } = readCross(cube);
  const goal = goalFor(goalSlots);
  const { perm } = getTables();
  const moves: string[] = [];
  let current = state;
  let d = goal.dist[current] as number;
  if (d < 0) throw new Error('cross solver: unreachable state');
  while (d > 0) {
    let advanced = false;
    for (let m = 0; m < perm.length; m++) {
      const n = stepState(current, perm[m] as Uint8Array);
      if (goal.dist[n] === d - 1) {
        moves.push(FACE_MOVES[m] as string);
        current = n;
        d--;
        advanced = true;
        break;
      }
    }
    if (!advanced) throw new Error('cross solver: no step toward the goal');
  }
  return moves.join(' ');
}

/** The largest number of moves any cross needs (read from the distance table, not quoted). */
export function maxCrossMoves(): number {
  const goal = goalFor(readCross(solvedCube()).goalSlots);
  let max = 0;
  for (const v of goal.dist) if (v > max) max = v;
  return max;
}

/**
 * The cube as the learner holds it for the cross: scrambled with white on top and green in
 * front (the standard scramble orientation), then flipped over with a `z2` so white is on the
 * bottom and green is still in front.
 */
export const crossCubeFor = (scramble: string): Cube =>
  applyAlgorithm(applyScramble(scramble), 'z2');

/** Cross cube-trainer puzzle: a scramble and a shortest cross solution for the flipped cube. */
export interface CrossPuzzle {
  scramble: string;
  /** A shortest solution (moves for the flipped cube). Empty if the cross is already solved. */
  shortest: string;
  /** Its length in moves. */
  length: number;
}

export function makeCrossPuzzle(random: () => number = Math.random): CrossPuzzle {
  // A scramble that leaves the cross solved would give an empty puzzle: draw again.
  for (;;) {
    const scramble = generateScramble(random);
    const shortest = solveCross(crossCubeFor(scramble));
    if (shortest !== '') return { scramble, shortest, length: shortest.split(' ').length };
  }
}

/** The move target for a level: any cross fits in 8, or "the shortest plus one". */
export function crossTarget(puzzle: CrossPuzzle, level: 'relaxed' | 'challenge'): number {
  return level === 'relaxed' ? 8 : Math.min(8, puzzle.length + 1);
}
