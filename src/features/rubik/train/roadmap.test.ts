import { describe, expect, it } from 'vitest';
import { missingTranslations } from '@/i18n/testing';
import {
  ALGORITHMS,
  LEARNING_ORDER,
  TWO_LOOK_OLL_IDS,
  TWO_LOOK_PLL_IDS,
} from '../domain/algorithms';
import type { Solve } from '../domain/stats';
import { COURSE_CHAPTERS } from '../learn/chapters';
import {
  STAGES,
  computeRoadmap,
  nextAlgorithms,
  recommend,
  routineFor,
  routineMinutes,
  type RoadmapInput,
} from './roadmap';

const solves = (...seconds: number[]): Solve[] =>
  seconds.map((s) => ({ timeMs: s * 1000, penalty: 'none' as const }));
const same = (n: number, seconds: number) => solves(...new Array<number>(n).fill(seconds));
const input = (s: Solve[], learned: string[] = []): RoadmapInput => ({
  solves: s,
  learnedIds: new Set(learned),
});

describe('stage ladder', () => {
  it('has eight numbered stages with decreasing time goals', () => {
    expect(STAGES.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    const below = STAGES.map((s) => s.belowMs).filter((x): x is number => x !== undefined);
    expect(below).toEqual([...below].sort((a, b) => b - a));
  });
});

describe('computeRoadmap: stage from solve history', () => {
  it('starts at stage 0 with no solves', () => {
    const r = computeRoadmap(input([]));
    expect(r.stage).toBe(0);
    expect(r.next?.n).toBe(1);
    expect(r.currentAverage).toBeNull();
    expect(r.actions).toHaveLength(3);
  });

  it('one solve is stage 1; five solves is stage 2 (slow times are fine)', () => {
    expect(computeRoadmap(input(same(1, 400))).stage).toBe(1);
    expect(computeRoadmap(input(same(4, 400))).stage).toBe(1);
    const five = computeRoadmap(input(same(5, 400)));
    expect(five.stage).toBe(2);
    expect(five.toNext).toEqual({ kind: 'average', gapMs: 280_000, needsAo12: false });
  });

  it('does not count a DNF as a finished solve', () => {
    const history: Solve[] = [...same(4, 300), { timeMs: 1000, penalty: 'dnf' }];
    expect(computeRoadmap(input(history)).stage).toBe(1);
  });

  it('under 2 minutes needs an average below 120 s (Ao5 is enough for this one)', () => {
    expect(computeRoadmap(input(same(5, 119))).stage).toBe(3);
    expect(computeRoadmap(input(same(5, 120))).stage).toBe(2);
  });

  it('higher stages need an Ao12: five fast solves are not enough', () => {
    expect(computeRoadmap(input(same(5, 25))).stage).toBe(3);
    const r = computeRoadmap(input(same(11, 25)));
    expect(r.stage).toBe(3);
    expect(r.toNext).toEqual({ kind: 'average', gapMs: null, needsAo12: true });
  });

  it.each([
    [59, 4],
    [60, 3],
    [39, 5],
    [40, 4],
    [29, 6],
    [30, 5],
    [19, 7],
    [20, 6],
    [14, 8],
    [15, 7],
  ])('twelve solves of %i s place you at stage %i', (seconds, stage) => {
    expect(computeRoadmap(input(same(12, seconds))).stage).toBe(stage);
  });

  it('uses the best Ao12 ever, so a slower stretch does not move you back, but shows the current one', () => {
    const history = [...same(12, 35), ...same(12, 70)];
    const r = computeRoadmap(input(history));
    expect(r.stage).toBe(5);
    expect(r.currentAverage?.label).toBe('Ao12');
    expect(r.currentAverage?.ms).toBeCloseTo(70_000);
  });

  it('trims the best and worst solve like a real Ao12', () => {
    // Ten solves at 35 s, one 5 s and one 5 minute: the Ao12 drops both extremes.
    const history = solves(5, ...new Array<number>(10).fill(35), 300);
    const r = computeRoadmap(input(history));
    expect(r.currentAverage?.ms).toBeCloseTo(35_000);
    expect(r.stage).toBe(5);
  });

  it('reports the gap to the next stage', () => {
    const r = computeRoadmap(input(same(12, 45)));
    expect(r.stage).toBe(4);
    expect(r.next?.n).toBe(5);
    expect(r.toNext).toEqual({ kind: 'average', gapMs: 5000, needsAo12: false });
  });

  it('stays at the top stage with nothing next', () => {
    const r = computeRoadmap(input(same(12, 10)));
    expect(r.stage).toBe(8);
    expect(r.next).toBeNull();
    expect(r.toNext).toBeNull();
    expect(r.actions).toHaveLength(3);
  });

  it('counts learned 2-look algorithms', () => {
    const r = computeRoadmap(input([], ['oll-sune', 'oll-line', 'pll-ua', 'pll-t']));
    expect(r.learned).toEqual({ oll: 2, ollTotal: 10, pll: 1, pllTotal: 7 });
  });
});

describe('recommendations', () => {
  it('always returns three distinct actions for every stage', () => {
    for (let stage = 0; stage <= 8; stage++) {
      const actions = recommend(input([]), stage);
      expect(actions, `stage ${stage}`).toHaveLength(3);
      expect(new Set(actions.map((a) => a.id)).size).toBe(3);
    }
  });

  it('sends a beginner to the course, the timer and the cross drill', () => {
    expect(recommend(input([]), 0).map((a) => a.id)).toEqual(['course', 'timer', 'drill:cross']);
  });

  it('sends a sub-2-minute solver to the CFOP chapters', () => {
    const targets = recommend(input([]), 3).map((a) => a.target);
    expect(targets[0]).toEqual({ kind: 'chapter', id: 'cfop-why' });
    expect(targets[1]).toEqual({ kind: 'chapter', id: 'cfop-cross' });
  });

  it('skips chapters already finished', () => {
    const done = new Set(['cfop-why', 'cfop-cross']);
    const actions = recommend({ solves: [], learnedIds: new Set(), completedChapters: done }, 3);
    expect(actions.map((a) => a.id)).not.toContain('chapter:cfop-why');
    expect(actions[0]?.target).toEqual({ kind: 'chapter', id: 'cfop-f2l-basics' });
  });

  it('suggests the next algorithm in learning order and moves on once it is learned', () => {
    const first = recommend(input([]), 4).find((a) => a.id.startsWith('learn:'));
    expect(first?.params?.name).toBe('Line (two edges, opposite)');
    const later = recommend(input([], ['oll-line']), 4).find((a) => a.id.startsWith('learn:'));
    expect(later?.params?.name).toBe('L shape (two edges, adjacent)');
  });

  it('every chapter target is a chapter that exists', () => {
    const ids = new Set(COURSE_CHAPTERS.map((c) => c.id));
    for (let stage = 0; stage <= 8; stage++) {
      for (const a of recommend(input([]), stage)) {
        if (a.target.kind === 'chapter') expect(ids.has(a.target.id), a.target.id).toBe(true);
      }
    }
  });
});

describe('learning order', () => {
  it('lists every library algorithm exactly once, 2-look sets first', () => {
    expect([...LEARNING_ORDER].sort()).toEqual(ALGORITHMS.map((a) => a.id).sort());
    expect(LEARNING_ORDER.slice(0, 10)).toEqual(TWO_LOOK_OLL_IDS);
    expect(LEARNING_ORDER.slice(10, 17)).toEqual(TWO_LOOK_PLL_IDS);
  });

  it('skips learned algorithms', () => {
    expect(nextAlgorithms(new Set(['oll-line']), 2)).toEqual(['oll-l-shape', 'oll-dot']);
    expect(nextAlgorithms(new Set(LEARNING_ORDER), 3)).toEqual([]);
  });
});

describe('daily routine', () => {
  it('is 20 to 30 minutes at every stage', () => {
    for (let stage = 0; stage <= 8; stage++) {
      const minutes = routineMinutes(routineFor(stage));
      expect(minutes, `stage ${stage}`).toBeGreaterThanOrEqual(20);
      expect(minutes).toBeLessThanOrEqual(30);
    }
  });
});

describe('roadmap text', () => {
  it('has a Vietnamese entry for every English string', () => {
    const strings: string[] = [];
    for (const s of STAGES) strings.push(s.title, s.goal, ...s.learn, ...s.practise);
    for (let stage = 0; stage <= 8; stage++) {
      for (const a of recommend(input([]), stage)) strings.push(a.title, a.detail);
      for (const r of routineFor(stage)) strings.push(r.title, r.detail);
    }
    expect(missingTranslations(strings)).toEqual([]);
  });
});
