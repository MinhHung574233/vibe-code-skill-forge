import { describe, expect, it } from 'vitest';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import {
  LEARNING_ORDER,
  TWO_LOOK_OLL_IDS,
  TWO_LOOK_PLL_IDS,
  algorithmById,
} from '../../domain/algorithms';
import {
  applyAlgorithm,
  isSolved,
  normalizeOrientation,
  parseAlgorithm,
  solvedCube,
  type Cube,
} from '../../domain/cube';
import { checkGoal, isKnownGoal } from '../../lab/goals';
import { solveCross } from '../../train/crossSolver';
import { F2L_CASES, readSlot } from '../advanced/f2lCases';
import type { Chapter, CourseBlock } from '../types';
import {
  ADVANCED_CHAPTERS,
  CROSS_EXAMPLE,
  CROSS_TRY,
  F2L_CASE_1_WRONG,
  NOTATION_FACTS,
} from './advanced';

const sameCube = (a: Cube, b: Cube) => {
  const key = (c: Cube) =>
    c
      .map((s) => `${s.pos.join()}|${s.normal.join()}|${s.color}`)
      .sort()
      .join(';');
  return key(a) === key(b);
};
const run = (setup: string, moves: string) =>
  applyAlgorithm(setup.trim() ? applyAlgorithm(solvedCube(), setup) : solvedCube(), moves);

const ids = ADVANCED_CHAPTERS.map((c) => c.id);

describe('advanced chapters: structure', () => {
  it('has the twelve chapters, unique ids with the right prefixes', () => {
    expect(ids).toEqual([
      'cfop-why',
      'cfop-cross',
      'cfop-f2l-basics',
      'cfop-f2l-cases',
      'cfop-oll-2look',
      'cfop-pll-2look',
      'adv-fingertricks',
      'adv-lookahead',
      'adv-practice',
      'adv-learning-order',
      'adv-notation',
      'adv-beyond',
    ]);
    for (const id of ids) expect(/^(cfop|adv)-/.test(id)).toBe(true);
  });

  it.each(ADVANCED_CHAPTERS.map((c) => [c.id, c] as const))(
    '%s is well formed',
    (_id, c: Chapter) => {
      expect(['intermediate', 'advanced']).toContain(c.level);
      expect(c.minutes).toBeGreaterThan(0);
      expect(c.title.length).toBeGreaterThan(3);
      expect(c.summary.length).toBeGreaterThan(10);
      expect(c.blocks.length).toBeGreaterThan(2);
      expect(c.quiz).toHaveLength(3);
      for (const q of c.quiz) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(4);
        expect(q.explain.length).toBeGreaterThanOrEqual(15);
      }
    },
  );
});

describe('advanced chapters: everything shown on the cube is true', () => {
  const blocks = ADVANCED_CHAPTERS.flatMap((c) => c.blocks.map((b) => [c.id, b] as const));
  const f2lBySetup = new Map(F2L_CASES.map((c) => [c.setup, c]));

  it('every move string parses', () => {
    for (const [id, b] of blocks) {
      if (b.kind === 'moves') expect(parseAlgorithm(b.moves), `${id}: ${b.moves}`).not.toBeNull();
      if (b.kind === 'cube') {
        expect(parseAlgorithm(b.setup || 'U'), `${id}: ${b.setup}`).not.toBeNull();
        if (b.alg) expect(parseAlgorithm(b.alg), `${id}: ${b.alg}`).not.toBeNull();
      }
    }
  });

  it('every cube demo ends where its caption says: solved, a solved pair, or a solved cross', () => {
    let checked = 0;
    for (const [id, b] of blocks) {
      if (b.kind !== 'cube' || !b.alg) continue;
      const end = run(b.setup, b.alg);
      const f2l = f2lBySetup.get(b.setup);
      if (f2l) {
        const slot = readSlot(end);
        expect(
          slot.pairSolved && slot.crossIntact && slot.otherSlotsIntact,
          `${id} ${f2l.id}`,
        ).toBe(true);
      } else if (b.setup === CROSS_EXAMPLE.setup) {
        expect(checkGoal('cross-on-bottom', end)).toBe(true);
      } else {
        const home = normalizeOrientation(end);
        expect(home && isSolved(home), `${id}: ${b.setup} then ${b.alg}`).toBe(true);
      }
      checked++;
    }
    expect(checked).toBeGreaterThanOrEqual(18);
  });

  it('every "try it" can be solved with its stated solution, and starts unsolved', () => {
    const tries = blocks.filter(([, b]) => b.kind === 'try') as [
      string,
      Extract<CourseBlock, { kind: 'try' }>,
    ][];
    expect(tries.length).toBeGreaterThanOrEqual(5);
    for (const [id, b] of tries) {
      expect(isKnownGoal(b.goal), `${id} goal`).toBe(true);
      expect(b.solution, `${id} needs a solution`).toBeTruthy();
      expect(checkGoal(b.goal, run(b.setup, '')), `${id} starts already solved`).toBe(false);
      expect(checkGoal(b.goal, run(b.setup, b.solution ?? '')), `${id} solution fails`).toBe(true);
    }
  });

  it('the cross examples have shortest solutions of 3 moves, as the text says', () => {
    for (const ex of [CROSS_EXAMPLE, CROSS_TRY]) {
      const shortest = solveCross(run(ex.setup, ''));
      expect(shortest.split(' ')).toHaveLength(3);
      expect(ex.solution.split(' ')).toHaveLength(3);
      expect(checkGoal('cross-on-bottom', run(ex.setup, ex.solution))).toBe(true);
    }
  });

  it('the notation equalities hold on the simulator', () => {
    expect(NOTATION_FACTS).toHaveLength(9);
    for (const [short, long] of NOTATION_FACTS) {
      expect(sameCube(run('', short), run('', long)), `${short} = ${long}`).toBe(true);
    }
  });

  it('the notation list is written from the same facts', () => {
    const chapter = ADVANCED_CHAPTERS.find((c) => c.id === 'adv-notation') as Chapter;
    const list = chapter.blocks.find(
      (b) => b.kind === 'list' && b.items[0]?.includes('is the same as'),
    ) as Extract<CourseBlock, { kind: 'list' }>;
    expect(list.items).toEqual(NOTATION_FACTS.map(([a, b]) => `${a} is the same as ${b}`));
  });

  it('the first trigger repeated six times is a full circle; U moves the front towards the left', () => {
    const six = new Array<string>(6).fill("R U R' U'").join(' ');
    expect(sameCube(run('', six), solvedCube())).toBe(true);
    // After U the front top row shows what was on the right: the front went left.
    const front = applyAlgorithm(solvedCube(), 'U').filter(
      (s) => s.normal.join() === '0,0,1' && s.pos[1] === 1,
    );
    expect(front.every((s) => s.color === 'R')).toBe(true);
  });

  it("the F2L quiz: only R U R' solves case 1", () => {
    const c1 = F2L_CASES[0]!;
    const start = applyAlgorithm(solvedCube(), c1.setup);
    expect(readSlot(applyAlgorithm(start, c1.solution)).pairSolved).toBe(true);
    for (const wrong of F2L_CASE_1_WRONG) {
      expect(readSlot(applyAlgorithm(start, wrong)).pairSolved, wrong).toBe(false);
    }
    const chapter = ADVANCED_CHAPTERS.find((c) => c.id === 'cfop-f2l-cases') as Chapter;
    const q = chapter.quiz[0]!;
    expect(q.options[q.correct]).toBe(c1.solution);
  });

  it("the notation quiz: r is R M', and the wrong answers are not", () => {
    const chapter = ADVANCED_CHAPTERS.find((c) => c.id === 'adv-notation') as Chapter;
    const q = chapter.quiz[1]!;
    expect(q.options[q.correct]).toBe("R M'");
    for (const [i, option] of q.options.entries()) {
      if (i !== q.correct) expect(sameCube(run('', option), run('', 'r')), option).toBe(false);
    }
  });
});

describe('advanced chapters: numbers and orders in the text', () => {
  it('2-look sets: 10 OLL (3 + 7), 7 PLL (3 + 4), 17 in all', () => {
    expect(TWO_LOOK_OLL_IDS).toHaveLength(10);
    expect(TWO_LOOK_PLL_IDS).toHaveLength(7);
    expect(TWO_LOOK_OLL_IDS.slice(0, 3)).toEqual(['oll-line', 'oll-l-shape', 'oll-dot']);
    expect(TWO_LOOK_PLL_IDS.slice(0, 3)).toEqual(['pll-aa', 'pll-ab', 'pll-e']);
    expect(TWO_LOOK_PLL_IDS.slice(3)).toEqual(['pll-ua', 'pll-ub', 'pll-h', 'pll-z']);
    const why = JSON.stringify(ADVANCED_CHAPTERS[0]);
    expect(why).toContain('17 in total: 10 for OLL and 7 for PLL');
  });

  it('the learning-order list matches LEARNING_ORDER', () => {
    expect(LEARNING_ORDER.slice(3, 10)).toEqual([
      'oll-sune',
      'oll-antisune',
      'oll-h',
      'oll-pi',
      'oll-u',
      'oll-t',
      'oll-l',
    ]);
    expect(LEARNING_ORDER.slice(17)).toEqual([
      'pll-t',
      'pll-ja',
      'pll-jb',
      'pll-y',
      'pll-f',
      'pll-ra',
      'pll-rb',
      'pll-v',
      'pll-na',
      'pll-nb',
      'pll-ga',
      'pll-gb',
      'pll-gc',
      'pll-gd',
    ]);
  });

  it('the algorithms shown in the OLL and PLL chapters are from the library', () => {
    for (const id of ['oll-line', 'oll-sune', 'oll-t', 'pll-aa', 'pll-ua', 'pll-h']) {
      expect(algorithmById(id)).toBeDefined();
    }
  });
});

describe('advanced chapters: Vietnamese', () => {
  it('has an entry for every string', () => {
    const strings: string[] = [];
    for (const c of ADVANCED_CHAPTERS) {
      strings.push(c.title, c.summary);
      for (const b of c.blocks) {
        if (b.kind === 'p' || b.kind === 'tip') strings.push(b.text);
        if (b.kind === 'list') strings.push(...b.items);
        if (b.kind === 'cube') strings.push(b.caption);
        if (b.kind === 'moves' && b.caption) strings.push(b.caption);
        if (b.kind === 'try') strings.push(b.prompt, ...(b.hint ? [b.hint] : []));
      }
      for (const q of c.quiz) {
        strings.push(q.prompt, q.explain);
        strings.push(...q.options);
      }
    }
    for (const id of [...TWO_LOOK_OLL_IDS, ...TWO_LOOK_PLL_IDS]) {
      const a = algorithmById(id);
      if (a) strings.push(a.name, a.recognise);
    }
    for (const f of F2L_CASES) strings.push(f.look);
    expect(missingTranslations(strings)).toEqual([]);
    expect(placeholderMismatches(strings)).toEqual([]);
  });
});
