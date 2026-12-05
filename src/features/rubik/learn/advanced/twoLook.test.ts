import { describe, expect, it } from 'vitest';
import { ALGORITHMS, TWO_LOOK_OLL_IDS, TWO_LOOK_PLL_IDS } from '../../domain/algorithms';
import {
  applyAlgorithm,
  invertAlgorithm,
  normalizeOrientation,
  solvedCube,
  type Cube,
} from '../../domain/cube';

/**
 * Proof that the 2-look claims in the chapters are true, by exhaustive search on the simulator.
 * Every last-layer state is reached from the solved cube by running the algorithms backwards,
 * with the top layer free to turn. A state counts as solved by "one look" when it is reached by a
 * single inverse algorithm from a state of the previous look.
 */
const TOP_TURNS = ['', 'U', "U'", 'U2'];
const closure = (c: Cube) => TOP_TURNS.map((m) => (m ? applyAlgorithm(c, m) : c));
const movesOf = (id: string) => ALGORITHMS.find((a) => a.id === id)?.moves ?? '';

/** The layer's pieces and how they sit (permutation and orientation). */
const permKey = (c: Cube) =>
  c
    .filter((s) => s.pos[1] === 1)
    .map((s) => `${s.pos.join()}|${s.normal.join()}|${s.color}`)
    .sort()
    .join(';');
/** Only where the yellow stickers are: the orientation of the last layer. */
const orientKey = (c: Cube) =>
  c
    .filter((s) => s.color === 'U')
    .map((s) => `${s.pos.join()}|${s.normal.join()}`)
    .sort()
    .join(';');

/** Everything reachable from `starts` by at most one inverse algorithm of `ids`, top turns free. */
function oneLook(
  starts: Iterable<Cube>,
  ids: readonly string[],
  keyOf: (c: Cube) => string,
): Map<string, Cube> {
  const out = new Map<string, Cube>();
  for (const s of starts) for (const c of closure(s)) out.set(keyOf(c), c);
  for (const s of [...out.values()]) {
    for (const id of ids) {
      const after = applyAlgorithm(s, invertAlgorithm(movesOf(id)));
      for (const c of closure(normalizeOrientation(after) ?? after)) {
        if (!out.has(keyOf(c))) out.set(keyOf(c), c);
      }
    }
  }
  return out;
}

const PLL_CORNERS = ['pll-aa', 'pll-ab', 'pll-e'];
const PLL_EDGES = ['pll-ua', 'pll-ub', 'pll-h', 'pll-z'];
const OLL_EDGES = ['oll-line', 'oll-l-shape', 'oll-dot'];
const OLL_CORNERS = ['oll-sune', 'oll-antisune', 'oll-h', 'oll-pi', 'oll-u', 'oll-t', 'oll-l'];

describe('2-look sets are complete', () => {
  it('the sets in the chapters are the ones searched here', () => {
    expect([...PLL_CORNERS, ...PLL_EDGES]).toEqual(TWO_LOOK_PLL_IDS);
    expect([...OLL_EDGES, ...OLL_CORNERS]).toEqual(TWO_LOOK_OLL_IDS);
  });

  it('2-look PLL: corners first, then edges, solves all 288 last-layer permutations', () => {
    const solved = [solvedCube()];
    // After the corner look, only the edges are wrong: one edge algorithm away from solved.
    const edgesOnly = oneLook(solved, PLL_EDGES, permKey);
    // Before it, any state that one corner algorithm brings into that set.
    const everything = oneLook(edgesOnly.values(), PLL_CORNERS, permKey);
    // The corner look leaves the corners right up to a turn of the top: 4 x 12 states.
    expect(edgesOnly.size).toBe(48);
    expect(everything.size).toBe(288);
    // ...and every one of those really is a legal last-layer state (all 288 exist).
    const allLegal = oneLook(
      solved,
      ALGORITHMS.filter((a) => a.set === 'pll').map((a) => a.id),
      permKey,
    );
    expect(allLegal.size).toBe(288);
    for (const key of allLegal.keys()) expect(everything.has(key)).toBe(true);
  }, 120_000);

  it('2-look OLL: edges first, then corners, solves all 216 last-layer orientations', () => {
    const solved = [solvedCube()];
    // After the edge look the cross is made: only corners are twisted (27 patterns).
    const crossMade = oneLook(solved, OLL_CORNERS, orientKey);
    const everything = oneLook(crossMade.values(), OLL_EDGES, orientKey);
    expect(crossMade.size).toBe(27);
    expect(everything.size).toBe(216);
  }, 120_000);
});
