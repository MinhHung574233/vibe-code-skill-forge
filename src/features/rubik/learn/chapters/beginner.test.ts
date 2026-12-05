import { afterEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import {
  applyAlgorithm,
  applyMove,
  invertAlgorithm,
  isSolved,
  parseAlgorithm,
  solvedCube,
  type Cube,
  type Face,
} from '../../domain/cube';
import { generateScramble } from '../../domain/scramble';
import { checkGoal, isKnownGoal } from '../../lab/goals';
import { LAB_COLORS } from '../../lab/palette';
import { parseToken, tokenize } from '../../lab/notation';
import {
  facing,
  findPiece,
  fromMoves,
  NORMAL,
  pieceSolved,
  randomLastLayer,
  seededRandom,
  slot,
  stickersAt,
  transplantTop,
  twistCorner,
  type Vec,
} from '../../lab/testKit';
import {
  finishLastLayer,
  makeTopCross,
  placeTopCorners,
  placeTopEdges,
  topEdgesUp,
} from '../beginnerProofs';
import { METHOD, triggerTimes } from '../beginnerMethod';
import type { CourseBlock } from '../types';
import {
  BEGINNER_CHAPTERS,
  CORNER_TWIST_DEMO_SOLUTION,
  LAST_LAYER_DEMO_SETUP,
  LAST_LAYER_DEMO_SOLUTION,
  PRACTICE_SCRAMBLE,
  TOP_CROSS_DOT,
  TOP_CROSS_DOT_SOLUTION,
  TOP_CROSS_L,
  TOP_CROSS_LINE,
} from './beginner';

afterEach(() => setLanguagePreference('en'));

const ALL_FACES: Face[] = ['U', 'D', 'L', 'R', 'F', 'B'];

describe('beginner chapters: shape', () => {
  it('has the eight chapters with unique ids', () => {
    expect(BEGINNER_CHAPTERS).toHaveLength(8);
    const ids = BEGINNER_CHAPTERS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[1]).toBe('rubik-symbols'); // linked from "What do these letters mean?"
  });

  it('gives each chapter 4 to 8 blocks and exactly three good questions', () => {
    for (const chapter of BEGINNER_CHAPTERS) {
      expect(chapter.blocks.length, chapter.id).toBeGreaterThanOrEqual(4);
      expect(chapter.blocks.length, chapter.id).toBeLessThanOrEqual(8);
      expect(chapter.quiz, chapter.id).toHaveLength(3);
      expect(
        chapter.blocks.some((b) => b.kind === 'cube' || b.kind === 'try'),
        chapter.id,
      ).toBe(true);
      for (const q of chapter.quiz) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.explain.length).toBeGreaterThanOrEqual(15);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(4);
      }
    }
  });

  it('only uses moves the simulator can read, and goals that exist', () => {
    for (const chapter of BEGINNER_CHAPTERS) {
      for (const block of chapter.blocks) {
        if (block.kind === 'cube') {
          expect(parseAlgorithm(block.setup), `${chapter.id} setup`).not.toBeNull();
          if (block.alg) expect(parseAlgorithm(block.alg), `${chapter.id} alg`).not.toBeNull();
        }
        if (block.kind === 'moves') {
          for (const token of tokenize(block.moves)) expect(parseToken(token)).not.toBeNull();
        }
        if (block.kind === 'try') {
          expect(isKnownGoal(block.goal), block.goal).toBe(true);
          expect(parseAlgorithm(block.setup)).not.toBeNull();
        }
      }
    }
  });

  it('has a Vietnamese entry for every string in the chapters', () => {
    const strings: string[] = [];
    for (const chapter of BEGINNER_CHAPTERS) {
      strings.push(chapter.title, chapter.summary);
      for (const block of chapter.blocks) strings.push(...blockStrings(block));
      for (const q of chapter.quiz) strings.push(q.prompt, ...q.options, q.explain);
    }
    expect(missingTranslations(strings)).toEqual([]);
    expect(placeholderMismatches(strings)).toEqual([]);
  });
});

function blockStrings(block: CourseBlock): string[] {
  switch (block.kind) {
    case 'p':
    case 'tip':
      return [block.text];
    case 'list':
      return [...block.items];
    case 'cube':
      return [block.caption];
    case 'moves':
      return block.caption ? [block.caption] : [];
    case 'try':
      return [block.prompt, ...(block.hint ? [block.hint] : [])];
  }
}

describe('every try challenge', () => {
  for (const chapter of BEGINNER_CHAPTERS) {
    chapter.blocks.forEach((block, i) => {
      if (block.kind !== 'try') return;
      it(`${chapter.id} block ${i + 1}: starts unsolved and the answer reaches the goal`, () => {
        const start = fromMoves(block.setup);
        expect(checkGoal(block.goal, start)).toBe(false);
        expect(block.solution).toBeDefined();
        const end = applyAlgorithm(start, block.solution as string);
        expect(checkGoal(block.goal, end)).toBe(true);
      });
    });
  }
});

describe('chapter 1: meet the cube', () => {
  const centres = (cube: Cube) => cube.filter((s) => s.pos.filter((c) => c === 0).length === 2);

  it('has 6 centres, 12 edges and 8 corners with 1, 2 and 3 colours', () => {
    const solved = solvedCube();
    const piecesWith = (n: number) =>
      new Set(
        solved
          .filter((s) => s.pos.filter((c) => c === 0).length === 3 - n)
          .map((s) => s.pos.join()),
      );
    expect(piecesWith(1).size).toBe(6);
    expect(piecesWith(2).size).toBe(12);
    expect(piecesWith(3).size).toBe(8);
    expect(solved).toHaveLength(54);
  });

  it('never moves a centre when you turn a face', () => {
    for (const face of ALL_FACES) {
      for (const suffix of ['', "'", '2']) {
        const turned = applyAlgorithm(solvedCube(), face + suffix);
        const before = centres(solvedCube());
        const after = centres(turned);
        before.forEach((s, i) => {
          expect(after[i]?.pos.join()).toBe(s.pos.join());
          expect(after[i]?.normal.join()).toBe(s.normal.join());
        });
      }
    }
  });

  it('a turn moves four edges and four corners (and the centre stays)', () => {
    const turned = applyAlgorithm(solvedCube(), 'R');
    const moved = new Set(
      turned
        .map((s, i) => ({ s, was: solvedCube()[i]! }))
        .filter(({ s, was }) => s.pos.join() !== was.pos.join())
        .map(({ was }) => was.pos.join()),
    );
    expect(moved.size).toBe(8);
  });

  it('draws opposite faces yellow/white, green/blue and orange/red', () => {
    const pairs = [
      [LAB_COLORS.U, LAB_COLORS.D, '#facc15', '#f8fafc'],
      [LAB_COLORS.F, LAB_COLORS.B, '#22c55e', '#2563eb'],
      [LAB_COLORS.R, LAB_COLORS.L, '#f97316', '#dc2626'],
    ];
    for (const [a, b, wa, wb] of pairs) {
      expect(a).toBe(wa);
      expect(b).toBe(wb);
    }
    expect(NORMAL.U[1]).toBe(1);
  });
});

describe('chapter 2: symbols', () => {
  it('undoes a move with its tick, a half turn with itself, and a list in reverse', () => {
    for (const face of ALL_FACES) {
      expect(isSolved(applyAlgorithm(applyAlgorithm(solvedCube(), face), `${face}'`))).toBe(true);
      expect(isSolved(applyAlgorithm(solvedCube(), `${face}2 ${face}2`))).toBe(true);
    }
    expect(invertAlgorithm('R U')).toBe("U' R'");
  });

  it('turns clockwise as seen looking at the face (U takes the front to the left)', () => {
    const turned = applyMove(solvedCube(), { name: 'U', amount: 1 });
    const frontTop = turned.find(
      (s) =>
        s.color === 'F' &&
        s.pos.join() === slot('U', 'L').join() &&
        s.normal.join() === NORMAL.L.join(),
    );
    expect(frontTop).toBeDefined();
  });
});

describe('chapter 3: the white cross', () => {
  const PETAL_SLOTS = ['F', 'R', 'B', 'L'] as const;
  const petal = (cube: Cube, side: Face) =>
    stickersAt(cube, slot('U', side)).find((s) => s.normal.join() === NORMAL.U.join())?.color ===
    'D';

  it('a daisy is four white edges around the yellow centre; half turns drop it into a cross', () => {
    const daisy = fromMoves('F2 R2 B2 L2');
    expect(checkGoal('daisy', daisy)).toBe(true);
    expect(checkGoal('cross-on-bottom', daisy)).toBe(false);
    expect(checkGoal('cross-on-bottom', applyAlgorithm(daisy, 'F2 R2 B2 L2'))).toBe(true);
    expect(checkGoal('daisy', solvedCube())).toBe(false);
  });

  it('the lowering procedure makes the cross from every order of the four petals', () => {
    const permutations: number[][] = [];
    const permute = (rest: number[], chosen: number[]) => {
      if (rest.length === 0) permutations.push(chosen);
      rest.forEach((r, i) => permute([...rest.slice(0, i), ...rest.slice(i + 1)], [...chosen, r]));
    };
    permute([0, 1, 2, 3], []);
    expect(permutations).toHaveLength(24);

    for (const perm of permutations) {
      const moves: (readonly [Vec, number])[] = perm.map((to, from) => [
        slot('U', PETAL_SLOTS[from] as Face),
        (to - from + 4) % 4,
      ]);
      let cube = transplantTop(fromMoves('F2 R2 B2 L2'), moves);
      expect(checkGoal('daisy', cube)).toBe(true);
      const used = new Set<Face>();
      for (let step = 0; step < 4; step++) {
        // Turn U until a petal's side colour matches the centre below it, then half-turn it.
        let done = false;
        for (const turn of ['', 'U', 'U2', "U'"]) {
          const turned = turn ? applyAlgorithm(cube, turn) : cube;
          const side = PETAL_SLOTS.find((f) => {
            if (used.has(f) || !petal(turned, f)) return false;
            const sticker = stickersAt(turned, slot('U', f)).find(
              (s) => s.normal.join() !== NORMAL.U.join(),
            );
            return sticker?.color === f;
          });
          if (side) {
            cube = applyAlgorithm(turned, `${side}2`);
            used.add(side);
            done = true;
            break;
          }
        }
        expect(done).toBe(true);
      }
      expect(checkGoal('cross-on-bottom', cube)).toBe(true);
    }
  });

  it('a white edge at the bottom with white down comes up with white up after a half turn', () => {
    const rng = seededRandom(3);
    let seen = 0;
    for (let i = 0; i < 400; i++) {
      const cube = applyAlgorithm(solvedCube(), generateScramble(rng, 20));
      const df = stickersAt(cube, slot('D', 'F'));
      const down = df.find((s) => s.color === 'D' && s.normal.join() === NORMAL.D.join());
      if (!down || petal(cube, 'F')) continue;
      const after = applyAlgorithm(cube, 'F2');
      expect(petal(after, 'F')).toBe(true);
      for (const f of ['R', 'B', 'L'] as const) expect(petal(after, f)).toBe(petal(cube, f));
      seen++;
    }
    expect(seen).toBeGreaterThan(5);
  });

  it('a white edge in the middle layer comes up with R (white on front) or F prime (white on right)', () => {
    const rng = seededRandom(5);
    let front = 0;
    let right = 0;
    for (let i = 0; i < 1500; i++) {
      const cube = applyAlgorithm(solvedCube(), generateScramble(rng, 20));
      const fr = stickersAt(cube, slot('F', 'R'));
      const white = fr.find((s) => s.color === 'D');
      if (!white) continue;
      const face = white.normal.join();
      if (face === NORMAL.F.join() && !petal(cube, 'R')) {
        const after = applyAlgorithm(cube, 'R');
        expect(petal(after, 'R')).toBe(true);
        for (const f of ['F', 'B', 'L'] as const) expect(petal(after, f)).toBe(petal(cube, f));
        front++;
      } else if (face === NORMAL.R.join() && !petal(cube, 'F')) {
        const after = applyAlgorithm(cube, "F'");
        expect(petal(after, 'F')).toBe(true);
        for (const f of ['R', 'B', 'L'] as const) expect(petal(after, f)).toBe(petal(cube, f));
        right++;
      }
    }
    expect(front).toBeGreaterThan(3);
    expect(right).toBeGreaterThan(3);
  });

  it('a top edge with white on its side drops into the middle layer after a turn of that face', () => {
    const rng = seededRandom(9);
    let seen = 0;
    for (let i = 0; i < 800; i++) {
      const cube = applyAlgorithm(solvedCube(), generateScramble(rng, 20));
      const uf = stickersAt(cube, slot('U', 'F'));
      const white = uf.find((s) => s.color === 'D');
      if (!white || white.normal.join() !== NORMAL.F.join()) continue;
      const after = applyAlgorithm(cube, 'F');
      const edge = findPiece(after, 'D', uf.find((s) => s !== white)!.color);
      expect(edge.join()).toBe(slot('F', 'R').join());
      expect(facing(after, edge, 'D')).toBe('F');
      seen++;
    }
    expect(seen).toBeGreaterThan(3);
  });

  it('the cross state checks side colours too (a white cross with swapped sides is not a cross)', () => {
    const wrong = applyAlgorithm(solvedCube(), 'F2 U2 F2');
    expect(checkGoal('cross-on-bottom', wrong)).toBe(false);
  });
});

describe('chapter 4: the corners', () => {
  const corner = (cube: Cube) => findPiece(cube, 'D', 'F', 'R');

  it('the trigger keeps the white cross, and repeating it six times does nothing', () => {
    const rng = seededRandom(21);
    for (let i = 0; i < 40; i++) {
      const base = randomLastLayer(rng);
      let cube = base;
      for (let n = 0; n < 6; n++) {
        cube = applyAlgorithm(cube, METHOD.trigger);
        expect(checkGoal('cross-on-bottom', cube)).toBe(true);
      }
      expect(cube).toEqual(base);
    }
  });

  it('white right needs 1 trigger, white up 3, white front 5, and never fewer', () => {
    const cases: [number, Face][] = [
      [1, 'R'],
      [3, 'U'],
      [5, 'F'],
    ];
    const rng = seededRandom(22);
    for (const [times, whiteFace] of cases) {
      for (let k = 0; k < 6; k++) {
        const base = randomLastLayer(rng);
        const start = applyAlgorithm(base, invertAlgorithm(triggerTimes(times)));
        // The white, green, orange corner is above its slot (top front-right)...
        expect(corner(start).join()).toBe(slot('U', 'F', 'R').join());
        // ...with the white square facing the way the chapter says...
        expect(facing(start, corner(start), 'D')).toBe(whiteFace);
        // ...and the rest of the first layer is in place.
        expect(checkGoal('cross-on-bottom', start)).toBe(true);
        for (const [a, b] of [
          ['B', 'R'],
          ['B', 'L'],
          ['F', 'L'],
        ] as const) {
          expect(pieceSolved(start, 'D', a, b)).toBe(true);
        }
        for (let n = 0; n < times; n++) {
          expect(checkGoal('first-layer-solved', applyAlgorithm(start, triggerTimes(n)))).toBe(
            false,
          );
        }
        expect(checkGoal('first-layer-solved', applyAlgorithm(start, triggerTimes(times)))).toBe(
          true,
        );
      }
    }
  });

  it('one trigger lifts a corner that sits twisted in the bottom slot, with the cross intact', () => {
    const rng = seededRandom(23);
    for (const twisted of [2, 4]) {
      for (let k = 0; k < 6; k++) {
        const start = applyAlgorithm(randomLastLayer(rng), triggerTimes(twisted));
        expect(corner(start).join()).toBe(slot('D', 'F', 'R').join());
        expect(pieceSolved(start, 'D', 'F', 'R')).toBe(false);
        const lifted = applyAlgorithm(start, METHOD.trigger);
        expect(corner(lifted)[1]).toBe(1); // now in the top layer
        expect(checkGoal('cross-on-bottom', lifted)).toBe(true);
      }
    }
  });
});

describe('chapter 5: the middle layer', () => {
  const rng = seededRandom(31);
  const bottomAndOtherEdges = (cube: Cube, except: Face[]) => {
    expect(checkGoal('first-layer-solved', cube)).toBe(true);
    for (const pair of [
      ['F', 'R'],
      ['F', 'L'],
      ['B', 'R'],
      ['B', 'L'],
    ] as const) {
      if (pair.join() === except.join()) continue;
      expect(pieceSolved(cube, pair[0], pair[1])).toBe(true);
    }
  };

  it('the right algorithm takes the top-front edge (green front, orange top) to the front-right', () => {
    for (let k = 0; k < 20; k++) {
      const solvedLayers = randomLastLayer(rng);
      const start = applyAlgorithm(solvedLayers, invertAlgorithm(METHOD.secondRight));
      const edge = findPiece(start, 'F', 'R');
      expect(edge.join()).toBe(slot('U', 'F').join());
      expect(facing(start, edge, 'F')).toBe('F');
      expect(facing(start, edge, 'R')).toBe('U');
      bottomAndOtherEdges(start, ['F', 'R']);
      expect(pieceSolved(start, 'F', 'R')).toBe(false);
      const end = applyAlgorithm(start, METHOD.secondRight);
      expect(pieceSolved(end, 'F', 'R')).toBe(true);
      expect(checkGoal('f2l-solved', end)).toBe(true);
    }
  });

  it('the left algorithm takes the top-front edge (green front, red top) to the front-left', () => {
    for (let k = 0; k < 20; k++) {
      const start = applyAlgorithm(randomLastLayer(rng), invertAlgorithm(METHOD.secondLeft));
      const edge = findPiece(start, 'F', 'L');
      expect(edge.join()).toBe(slot('U', 'F').join());
      expect(facing(start, edge, 'F')).toBe('F');
      expect(facing(start, edge, 'L')).toBe('U');
      bottomAndOtherEdges(start, ['F', 'L']);
      const end = applyAlgorithm(start, METHOD.secondLeft);
      expect(checkGoal('f2l-solved', end)).toBe(true);
    }
  });

  it('the two algorithms are mirror images (swap R and L, clockwise and counter-clockwise)', () => {
    const mirror = (alg: string) =>
      tokenize(alg)
        .map((tok) => {
          const base = tok[0] as string;
          const flipped = base === 'R' ? 'L' : base === 'L' ? 'R' : base;
          const rest = tok.slice(1);
          const turn = rest === '2' ? '2' : rest === "'" ? '' : "'";
          return flipped + turn;
        })
        .join(' ');
    expect(mirror(METHOD.secondRight)).toBe(METHOD.secondLeft);
  });

  it('an edge already in its slot is popped out to the top layer by its algorithm', () => {
    for (const [alg, pair] of [
      [METHOD.secondRight, ['F', 'R']],
      [METHOD.secondLeft, ['F', 'L']],
    ] as const) {
      for (let k = 0; k < 10; k++) {
        const start = randomLastLayer(rng);
        expect(pieceSolved(start, pair[0], pair[1])).toBe(true);
        const after = applyAlgorithm(start, alg);
        expect(findPiece(after, pair[0], pair[1])[1]).toBe(1);
        bottomAndOtherEdges(after, [...pair]);
      }
    }
  });
});

describe('chapter 6: the yellow cross', () => {
  it('draws the line, the L and the dot the way the pictures say', () => {
    expect(topEdgesUp(fromMoves(TOP_CROSS_LINE))).toBe('RL'); // from left to right
    expect(topEdgesUp(fromMoves(TOP_CROSS_L))).toBe('BL'); // back and left
    expect(topEdgesUp(fromMoves(TOP_CROSS_DOT))).toBe('');
    for (const setup of [TOP_CROSS_LINE, TOP_CROSS_L, TOP_CROSS_DOT]) {
      expect(checkGoal('f2l-solved', fromMoves(setup))).toBe(true);
    }
  });

  it('one run turns a left-right line into the cross and a back-left L into a line', () => {
    const rng = seededRandom(41);
    let lines = 0;
    let els = 0;
    for (let i = 0; i < 300; i++) {
      const cube = randomLastLayer(rng);
      const pattern = topEdgesUp(cube);
      const after = applyAlgorithm(cube, METHOD.topCross);
      expect(checkGoal('f2l-solved', after)).toBe(true);
      if (pattern === 'RL') {
        expect(topEdgesUp(after)).toBe('FRBL');
        lines++;
      } else if (pattern === 'BL') {
        expect(topEdgesUp(after)).toBe('RL');
        els++;
      }
    }
    expect(lines).toBeGreaterThan(3);
    expect(els).toBeGreaterThan(3);
  });

  it('a dot becomes an L after one run', () => {
    const after = applyAlgorithm(fromMoves(TOP_CROSS_DOT), METHOD.topCross);
    const pattern = topEdgesUp(after);
    expect(pattern).toHaveLength(2);
    expect(['FR', 'RB', 'BL', 'FL']).toContain(pattern); // two next to each other
  });

  it('the dot picture, solution and the procedure agree', () => {
    const solved = applyAlgorithm(fromMoves(TOP_CROSS_DOT), TOP_CROSS_DOT_SOLUTION);
    expect(checkGoal('top-cross', solved)).toBe(true);
    const run = makeTopCross(fromMoves(TOP_CROSS_DOT));
    expect(run.repeats).toBe(3);
    expect(applyAlgorithm(fromMoves(TOP_CROSS_DOT), run.moves.join(' '))).toEqual(run.cube);
  });

  it('the procedure makes the cross in at most three runs, from any last layer', () => {
    const rng = seededRandom(42);
    const shapes = new Set<string>();
    for (let i = 0; i < 300; i++) {
      const cube = randomLastLayer(rng);
      shapes.add(topEdgesUp(cube).length === 2 ? 'two' : String(topEdgesUp(cube).length));
      const run = makeTopCross(cube);
      expect(run.repeats).toBeLessThanOrEqual(3);
      expect(checkGoal('top-cross', run.cube)).toBe(true);
    }
    expect([...shapes].sort()).toEqual(['0', '4', 'two']);
  });
});

/** The colour of the square on top of the top front-right corner. */
const topColor = (cube: Cube) =>
  stickersAt(cube, slot('U', 'F', 'R')).find((s) => s.normal.join() === NORMAL.U.join())?.color;

describe('chapter 7: finish the top layer', () => {
  it('the edge algorithm swaps two neighbouring top edges (the front and the left)', () => {
    const rng = seededRandom(51);
    for (let i = 0; i < 20; i++) {
      const base = randomLastLayer(rng);
      const start = applyAlgorithm(base, invertAlgorithm(METHOD.edgeSwap));
      const end = applyAlgorithm(start, METHOD.edgeSwap);
      expect(end).toEqual(base);
    }
    const swapped = fromMoves(METHOD.edgeSwap);
    expect(checkGoal('top-cross', swapped)).toBe(true);
    const front = stickersAt(swapped, slot('U', 'F')).find(
      (s) => s.normal.join() === NORMAL.F.join(),
    );
    const left = stickersAt(swapped, slot('U', 'L')).find(
      (s) => s.normal.join() === NORMAL.L.join(),
    );
    const back = stickersAt(swapped, slot('U', 'B')).find(
      (s) => s.normal.join() === NORMAL.B.join(),
    );
    const right = stickersAt(swapped, slot('U', 'R')).find(
      (s) => s.normal.join() === NORMAL.R.join(),
    );
    expect([front?.color, left?.color, back?.color, right?.color]).toEqual(['L', 'F', 'B', 'R']);
  });

  it('the edge procedure places all four top edges in at most two runs', () => {
    const rng = seededRandom(52);
    const starts = new Set<string>();
    for (let i = 0; i < 300; i++) {
      const cube = makeTopCross(randomLastLayer(rng)).cube;
      const run = placeTopEdges(cube);
      expect(run.repeats).toBeLessThanOrEqual(2);
      expect(checkGoal('top-edges-placed', run.cube)).toBe(true);
      starts.add(String(run.repeats));
    }
    expect([...starts].sort()).toEqual(['0', '1', '2']);
  });

  it('the corner algorithm keeps the front-right corner and the edges, and moves three corners', () => {
    const start = fromMoves(METHOD.cornerCycle);
    expect(checkGoal('top-edges-placed', start)).toBe(true);
    expect(checkGoal('f2l-solved', start)).toBe(true);
    // Three runs bring the three moved corners home: it is a three-corner cycle.
    expect(isSolved(applyAlgorithm(solvedCube(), triple(METHOD.cornerCycle)))).toBe(true);
    const cornerAt = (cube: Cube, a: Face, b: Face) =>
      stickersAt(cube, slot('U', a, b))
        .map((s) => s.color)
        .sort()
        .join('');
    expect(cornerAt(start, 'F', 'R')).toBe(['U', 'F', 'R'].sort().join(''));
    for (const [a, b] of [
      ['B', 'R'],
      ['B', 'L'],
      ['F', 'L'],
    ] as const) {
      expect(cornerAt(start, a, b)).not.toBe(['U', a, b].sort().join(''));
    }
  });

  it('the corner procedure places all four corners in at most three runs', () => {
    const rng = seededRandom(53);
    for (let i = 0; i < 300; i++) {
      const cube = placeTopEdges(makeTopCross(randomLastLayer(rng)).cube).cube;
      const run = placeTopCorners(cube);
      expect(run.repeats).toBeLessThanOrEqual(3);
      expect(checkGoal('top-corners-placed', run.cube)).toBe(true);
      expect(checkGoal('top-edges-placed', run.cube)).toBe(true);
    }
  });

  it('twisting: yellow right needs 2 runs, yellow front 4, and all 27 twist patterns solve', () => {
    const corners = [
      ['F', 'R'],
      ['B', 'R'],
      ['B', 'L'],
      ['F', 'L'],
    ] as const;
    let patterns = 0;
    const seen = new Set<string>();
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 3; b++) {
        for (let c = 0; c < 3; c++) {
          const d = (9 - a - b - c) % 3;
          let cube = solvedCube();
          [a, b, c, d].forEach((k, i) => {
            const [x, y] = corners[i] as readonly [Face, Face];
            cube = twistCorner(cube, slot('U', x, y), k);
          });
          expect(checkGoal('top-corners-placed', cube)).toBe(true);
          for (let corner = 0; corner < 4; corner++) {
            const face = facing(cube, slot('U', 'F', 'R'), 'U');
            let n = 0;
            while (topColor(cube) !== 'U' && n < 6) {
              cube = applyAlgorithm(cube, METHOD.cornerTwist);
              n++;
            }
            expect(n).toBe(face === 'U' ? 0 : face === 'R' ? 2 : 4);
            seen.add(face);
            cube = applyAlgorithm(cube, 'U');
          }
          expect(isSolved(cube)).toBe(true);
          patterns++;
        }
      }
    }
    expect(patterns).toBe(27);
    expect([...seen].sort()).toEqual(['F', 'R', 'U']);
  });

  it('the whole last layer is solved by the four steps from any shuffled top layer', () => {
    const rng = seededRandom(54);
    for (let i = 0; i < 300; i++) {
      expect(finishLastLayer(randomLastLayer(rng)).solved).toBe(true);
    }
  });

  it('the corner-twist picture starts as three twisted corners and ends solved', () => {
    const start = fromMoves(invertAlgorithm(CORNER_TWIST_DEMO_SOLUTION));
    expect(checkGoal('top-corners-placed', start)).toBe(true);
    expect(checkGoal('top-edges-placed', start)).toBe(true);
    expect(checkGoal('solved', start)).toBe(false);
    expect(isSolved(applyAlgorithm(start, CORNER_TWIST_DEMO_SOLUTION))).toBe(true);
  });
});

function triple(alg: string): string {
  return `${alg} ${alg} ${alg}`;
}

describe('chapter 8: the whole method', () => {
  it('the last-layer demo picture is solved by the written moves, which the procedure produces', () => {
    const start = fromMoves(LAST_LAYER_DEMO_SETUP);
    expect(checkGoal('f2l-solved', start)).toBe(true);
    expect(checkGoal('solved', start)).toBe(false);
    const run = finishLastLayer(start);
    expect(run.solved).toBe(true);
    expect(run.moves.join(' ')).toBe(LAST_LAYER_DEMO_SOLUTION);
    expect(isSolved(applyAlgorithm(start, LAST_LAYER_DEMO_SOLUTION))).toBe(true);
  });

  it('the practice scramble is undone by its inverse', () => {
    expect(isSolved(fromMoves(`${PRACTICE_SCRAMBLE} ${invertAlgorithm(PRACTICE_SCRAMBLE)}`))).toBe(
      true,
    );
  });

  it('the algorithm list in the chapter matches the method constants', () => {
    const last = BEGINNER_CHAPTERS.at(-1);
    const items = last?.blocks.find((b) => b.kind === 'list')
      ? (last.blocks.find((b) => b.kind === 'list') as { items: readonly string[] }).items
      : [];
    const text = items.join('\n');
    for (const alg of [
      METHOD.trigger,
      METHOD.topCross,
      METHOD.edgeSwap,
      METHOD.cornerCycle,
      METHOD.cornerTwist,
    ]) {
      expect(text).toContain(alg);
    }
  });
});
