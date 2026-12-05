import { describe, expect, it } from 'vitest';
import { ALGORITHMS, algorithmsInSet, caseDiagram, type AlgorithmSet } from '../domain/algorithms';
import {
  applyAlgorithm,
  invertAlgorithm,
  isSolved,
  normalizeOrientation,
  solvedCube,
  type Cube,
} from '../domain/cube';
import { generateScramble, seededRandom } from '../domain/scramble';
import {
  AUFS,
  caseOfTheDay,
  makeCase,
  makeRecognitionQuestion,
  selectPool,
  randomCase,
} from './cases';
import {
  crossCubeFor,
  crossTarget,
  makeCrossPuzzle,
  maxCrossMoves,
  solveCross,
} from './crossSolver';
import { joinMoves } from './moves';
import { parseRecallCards, RECALL_KEY } from './recallStore';
import {
  DAY_MS,
  NEW_RECALL_CARD,
  RELEARN_DELAY_MS,
  buildRecallQueue,
  nextDueAt,
  reviewCard,
  type RecallCard,
} from './srs';

describe('joinMoves', () => {
  it('merges neighbouring turns of one face and does the same thing to a cube', () => {
    expect(joinMoves("R U'", 'U')).toBe('R');
    expect(joinMoves('R U', 'U')).toBe('R U2');
    expect(joinMoves('R U2', 'U2 F')).toBe('R F');
    expect(joinMoves("U'", "U'")).toBe('U2');
    expect(joinMoves('U2', 'U')).toBe("U'");
    for (const [a, b] of [
      ["R U R'", "R' U2"],
      ['F2 U', "U' F"],
    ] as const) {
      const separate = applyAlgorithm(applyAlgorithm(solvedCube(), a), b);
      expect(sameCube(separate, applyAlgorithm(solvedCube(), joinMoves(a, b)))).toBe(true);
    }
  });
});

function sameCube(a: Cube, b: Cube): boolean {
  const key = (c: Cube) =>
    c
      .map((s) => `${s.pos.join()}|${s.normal.join()}|${s.color}`)
      .sort()
      .join(';');
  return key(a) === key(b);
}

const topOriented = (cube: Cube) =>
  cube.filter((s) => s.normal.join() === '0,1,0').every((s) => s.color === 'U');

describe('last-layer cases', () => {
  it('the setup really creates the case, and the solution really solves it, for every algorithm and AUF', () => {
    for (const alg of ALGORITHMS) {
      for (const auf of AUFS) {
        const c = makeCase(alg, auf);
        const start = applyAlgorithm(solvedCube(), c.setup);
        expect(isSolved(start), `${alg.id} ${auf} is not already solved`).toBe(false);
        // The picture is the state the setup builds.
        if (auf === '') expect(c.diagram).toEqual(caseDiagram(alg.moves));
        const end = normalizeOrientation(applyAlgorithm(start, c.solution));
        expect(end && isSolved(end), `${alg.id} ${auf}`).toBe(true);
      }
    }
  });

  it('with no AUF the setup is exactly the inverse algorithm', () => {
    for (const alg of ALGORITHMS) {
      expect(makeCase(alg, '').setup).toBe(invertAlgorithm(alg.moves));
      expect(makeCase(alg, '').solution).toBe(alg.moves);
    }
  });

  it('no other algorithm of the same set solves a case (so a quiz answer is unambiguous)', () => {
    for (const set of ['pll', 'oll'] as AlgorithmSet[]) {
      const algs = algorithmsInSet(set);
      for (const a of algs) {
        const state = applyAlgorithm(solvedCube(), invertAlgorithm(a.moves));
        for (const b of algs) {
          if (a === b) continue;
          for (const pre of AUFS) {
            for (const post of AUFS) {
              const after = applyAlgorithm(state, `${pre} ${b.moves} ${post}`.trim());
              // PLL solves the whole cube; OLL makes the top face one colour.
              const works =
                set === 'pll' ? isSolved(after) : topOriented(normalizeOrientation(after) ?? after);
              expect(works, `${b.id} also solves ${a.id} (${pre}/${post})`).toBe(false);
            }
          }
        }
      }
    }
  });

  it('random cases vary, avoid immediate repeats, and use only the pool', () => {
    const pool = algorithmsInSet('oll').slice(0, 4);
    const random = seededRandom(7);
    let previous: string | undefined;
    const seen = new Set<string>();
    for (let i = 0; i < 60; i++) {
      const c = randomCase(pool, random, previous);
      expect(c.alg.id).not.toBe(previous);
      expect(pool).toContain(c.alg);
      seen.add(c.alg.id);
      previous = c.alg.id;
    }
    expect(seen.size).toBe(4);
    expect(() => randomCase([], random)).toThrow();
    // A pool of one may repeat (there is nothing else).
    expect(randomCase([pool[0]!], random, pool[0]!.id).alg).toBe(pool[0]);
  });

  it('can pick without a top-layer turn', () => {
    const random = seededRandom(3);
    for (let i = 0; i < 20; i++)
      expect(randomCase(ALGORITHMS, random, undefined, false).auf).toBe('');
  });

  it('pools: the learner�s marked algorithms, the 2-look set, or everything', () => {
    const marked = new Map<string, 'learning' | 'learned'>([
      ['oll-sune', 'learned'],
      ['pll-t', 'learning'],
    ]);
    expect(selectPool(marked, 'mine', 'both').pool.map((a) => a.id)).toEqual(['oll-sune', 'pll-t']);
    expect(selectPool(marked, 'mine', 'pll').pool.map((a) => a.id)).toEqual(['pll-t']);
    expect(selectPool(marked, 'mine', 'pll').usingFallback).toBe(false);
    expect(selectPool(marked, 'all', 'both').pool).toHaveLength(31);
    expect(selectPool(marked, 'all', 'oll').pool).toHaveLength(10);
    expect(selectPool(marked, 'two-look', 'both').pool).toHaveLength(17);
    expect(selectPool(marked, 'two-look', 'pll').pool.map((a) => a.id)).toEqual([
      'pll-aa',
      'pll-ab',
      'pll-e',
      'pll-ua',
      'pll-ub',
      'pll-h',
      'pll-z',
    ]);
  });

  it('with nothing marked, "mine" falls back to the 2-look set and says so', () => {
    const none = selectPool(new Map(), 'mine', 'oll');
    expect(none.usingFallback).toBe(true);
    expect(none.pool).toHaveLength(10);
    expect(selectPool(undefined, 'mine', 'both').pool).toHaveLength(17);
    // Marked algorithms outside the chosen set do not count.
    const onlyOll = new Map<string, 'learning' | 'learned'>([['oll-sune', 'learned']]);
    expect(selectPool(onlyOll, 'mine', 'pll')).toMatchObject({ usingFallback: true });
  });

  it('case of the day is stable for a date, and varies across dates', () => {
    const a = caseOfTheDay('2026-05-01');
    expect(caseOfTheDay('2026-05-01')).toEqual(a);
    const ids = new Set<string>();
    for (let d = 1; d <= 28; d++)
      ids.add(caseOfTheDay(`2026-02-${String(d).padStart(2, '0')}`).alg.id);
    expect(ids.size).toBeGreaterThan(8);
    const end = normalizeOrientation(applyAlgorithm(solvedCube(), joinMoves(a.setup, a.solution)));
    expect(end && isSolved(end)).toBe(true);
  });
});

describe('recognition quiz', () => {
  it('always has four distinct options from one set, with the right one at `correct`', () => {
    const random = seededRandom(11);
    for (let i = 0; i < 300; i++) {
      const pool = ALGORITHMS;
      const q = makeRecognitionQuestion(pool, random);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options.map((o) => o.id)).size).toBe(4);
      expect(new Set(q.options.map((o) => o.name)).size).toBe(4);
      expect(new Set(q.options.map((o) => o.set)).size).toBe(1);
      expect(q.options[q.correct]).toBe(q.case.alg);
      // The correct option's algorithm solves the case in the picture.
      const end = normalizeOrientation(
        applyAlgorithm(applyAlgorithm(solvedCube(), q.case.setup), q.case.solution),
      );
      expect(end && isSolved(end)).toBe(true);
    }
  });

  it('puts the right answer in every position over many questions', () => {
    const random = seededRandom(5);
    const positions = new Set<number>();
    for (let i = 0; i < 60; i++) positions.add(makeRecognitionQuestion(ALGORITHMS, random).correct);
    expect(positions.size).toBe(4);
  });

  it('works with a small learned pool, taking the wrong answers from the whole set', () => {
    const random = seededRandom(9);
    const pool = algorithmsInSet('pll').filter((a) => a.id === 'pll-t');
    const q = makeRecognitionQuestion(pool, random);
    expect(q.case.alg.id).toBe('pll-t');
    expect(new Set(q.options.map((o) => o.id)).size).toBe(4);
  });
});

describe('recall scheduling (SM-2)', () => {
  const now = 1_000_000;
  it('a good first recall comes back tomorrow, then in 6 days, then grows', () => {
    const first = reviewCard(NEW_RECALL_CARD, 'good', now);
    expect(first).toMatchObject({ state: 'review', intervalDays: 1, repetitions: 1 });
    expect(first.dueAt).toBe(now + DAY_MS);
    const second = reviewCard(first, 'good', now);
    expect(second.intervalDays).toBe(6);
    const third = reviewCard(second, 'good', now);
    expect(third.intervalDays).toBe(Math.round(6 * third.ease));
    expect(third.intervalDays).toBeGreaterThan(6);
  });

  it('forgetting restarts the card and brings it back in ten minutes', () => {
    const known = reviewCard(reviewCard(NEW_RECALL_CARD, 'good', now), 'good', now);
    const lapse = reviewCard(known, 'again', now);
    expect(lapse).toMatchObject({ state: 'learning', repetitions: 0, intervalDays: 0, lapses: 1 });
    expect(lapse.dueAt).toBe(now + RELEARN_DELAY_MS);
  });

  it('ease rises on easy, falls on hard, and never drops below 1.3', () => {
    expect(reviewCard(NEW_RECALL_CARD, 'easy', now).ease).toBeGreaterThan(NEW_RECALL_CARD.ease);
    expect(reviewCard(NEW_RECALL_CARD, 'hard', now).ease).toBeLessThan(NEW_RECALL_CARD.ease);
    let card: RecallCard = NEW_RECALL_CARD;
    for (let i = 0; i < 30; i++) card = reviewCard(card, 'again', now);
    expect(card.ease).toBe(1.3);
  });

  it('builds a queue: due cards first (most overdue first), then new ones up to the limit', () => {
    const cards: Record<string, RecallCard> = {
      a: { ...NEW_RECALL_CARD, state: 'review', dueAt: now - 1000 },
      b: { ...NEW_RECALL_CARD, state: 'review', dueAt: now - 5000 },
      c: { ...NEW_RECALL_CARD, state: 'review', dueAt: now + DAY_MS },
    };
    const queue = buildRecallQueue(['a', 'b', 'c', 'd', 'e', 'f'], cards, { now, newLimit: 2 });
    expect(queue).toEqual({ ids: ['b', 'a', 'd', 'e'], dueCount: 2, newCount: 2 });
    expect(nextDueAt(['c', 'a'], cards)).toBe(now - 1000);
    expect(nextDueAt(['x'], cards)).toBeNull();
  });
});

describe('stored recall cards', () => {
  it('reads valid cards and ignores anything damaged', () => {
    expect(RECALL_KEY).toBe('sf-rubik-recall');
    const good = { 'pll-t': { ...NEW_RECALL_CARD, state: 'review', intervalDays: 6, dueAt: 5 } };
    expect(parseRecallCards(JSON.stringify(good))).toEqual(good);
    expect(parseRecallCards(null)).toEqual({});
    expect(parseRecallCards('not json')).toEqual({});
    expect(parseRecallCards('[1,2]')).toEqual({});
    expect(parseRecallCards(JSON.stringify({ x: { state: 'review' }, ...good }))).toEqual(good);
  });
});

// ---- Cross solver --------------------------------------------------------------------------

/** Independent check: every edge with the bottom-centre colour sits on the bottom, next to its centre. */
function crossSolved(cube: Cube): boolean {
  const bottom = cube.find((s) => s.pos.join() === '0,-1,0' && s.normal.join() === '0,-1,0');
  if (!bottom) return false;
  const centreNormal = (colour: string) =>
    cube
      .find((s) => s.pos.filter((c) => c === 0).length === 2 && s.color === colour)
      ?.normal.join();
  const edges = cube.filter((s) => s.pos.filter((c) => c === 0).length === 1);
  const crossStickers = edges.filter((s) => s.color === bottom.color);
  if (crossStickers.length !== 4) return false;
  return crossStickers.every((own) => {
    const partner = edges.find((o) => o !== own && o.pos.join() === own.pos.join());
    return (
      own.normal.join() === bottom.normal.join() &&
      partner !== undefined &&
      partner.normal.join() === centreNormal(partner.color)
    );
  });
}

/** The cube as the learner holds it: scrambled with white on top, then flipped over (z2). */
const crossCube = crossCubeFor;

describe('cross solver', () => {
  it('solves a cross in 8 moves or fewer for every scramble (proven by the distance table)', () => {
    expect(maxCrossMoves()).toBe(8);
  });

  it('gives no moves for a solved cross, and a correct short solution for a simple scramble', () => {
    expect(solveCross(applyAlgorithm(solvedCube(), 'z2'))).toBe('');
    // The independent checker is not fooled: a scrambled cross is not solved.
    expect(crossSolved(applyAlgorithm(solvedCube(), 'z2'))).toBe(true);
    expect(crossSolved(crossCube('R U'))).toBe(false);
    const sol = solveCross(crossCube('R U'));
    expect(sol.split(' ').length).toBeLessThanOrEqual(2);
    expect(crossSolved(applyAlgorithm(crossCube('R U'), sol))).toBe(true);
  });

  it('solves 60 random scrambles: the solution works on the simulator and is within 8 moves', () => {
    const random = seededRandom(2026);
    for (let i = 0; i < 60; i++) {
      const scramble = generateScramble(random);
      const cube = crossCube(scramble);
      expect(crossSolved(cube) || solveCross(cube) !== '').toBe(true);
      const solution = solveCross(cube);
      const moves = solution === '' ? [] : solution.split(' ');
      expect(moves.length, scramble).toBeLessThanOrEqual(8);
      const solved = solution === '' ? cube : applyAlgorithm(cube, solution);
      expect(crossSolved(solved), `${scramble} => ${solution}`).toBe(true);
    }
  });

  it('is never longer than the scramble that made it (short scrambles prove optimal-ish length)', () => {
    const random = seededRandom(77);
    for (let i = 0; i < 40; i++) {
      const scramble = generateScramble(random, 1 + (i % 4));
      const solution = solveCross(crossCube(scramble));
      expect(solution === '' ? 0 : solution.split(' ').length).toBeLessThanOrEqual(
        scramble.split(' ').length,
      );
    }
  });

  it('is fast enough to run on a phone (table plus 20 solutions well under 300 ms warm)', () => {
    solveCross(crossCube('R U')); // builds the table once
    const random = seededRandom(1);
    const cubes = Array.from({ length: 20 }, () => crossCube(generateScramble(random)));
    const start = performance.now();
    for (const cube of cubes) solveCross(cube);
    expect(performance.now() - start).toBeLessThan(300);
  });

  it('makes puzzles whose shortest solution works and whose targets are fair', () => {
    const random = seededRandom(31);
    for (let i = 0; i < 25; i++) {
      const puzzle = makeCrossPuzzle(random);
      expect(puzzle.shortest.split(' ')).toHaveLength(puzzle.length);
      expect(puzzle.length).toBeGreaterThan(0);
      expect(crossSolved(applyAlgorithm(crossCubeFor(puzzle.scramble), puzzle.shortest))).toBe(
        true,
      );
      expect(crossTarget(puzzle, 'relaxed')).toBe(8);
      const challenge = crossTarget(puzzle, 'challenge');
      expect(challenge).toBeGreaterThanOrEqual(puzzle.length);
      expect(challenge).toBeLessThanOrEqual(8);
    }
  });
});
