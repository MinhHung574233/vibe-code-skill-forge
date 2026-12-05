import {
  LEARNING_ORDER,
  TWO_LOOK_OLL_IDS,
  TWO_LOOK_PLL_IDS,
  algorithmById,
} from '../domain/algorithms';
import { averageOf, bestAverageOf, effectiveMs, type Solve } from '../domain/stats';

/**
 * "Road to fast solving": a ladder of milestones from a first solve to sub-15 seconds, and a
 * pure function that places the learner on it from their own solve times and learned algorithms.
 * Thresholds are the milestones many cubers use; how long each takes varies a lot from person to
 * person, so nothing here promises a pace.
 */
export type DrillId = 'recognise' | 'recall' | 'last-layer' | 'cross' | 'today';

export type RoadmapTarget =
  | { kind: 'chapter'; id: string }
  | { kind: 'course' }
  | { kind: 'timer' }
  | { kind: 'algorithms' }
  | { kind: 'drill'; drill: DrillId };

export interface RoadmapAction {
  id: string;
  /** English source strings; `params` values that are text are translated where shown. */
  title: string;
  detail: string;
  params?: Record<string, string | number>;
  target: RoadmapTarget;
}

export interface Stage {
  n: number;
  title: string;
  /** What it means to be here. */
  goal: string;
  /** What to learn on the way. */
  learn: readonly string[];
  /** What to practise. */
  practise: readonly string[];
  /** Ao12 (average of 12) you are aiming below, in milliseconds. Absent for the first stages. */
  belowMs?: number;
}

const SECOND = 1000;

export const STAGES: readonly Stage[] = [
  {
    n: 1,
    title: 'Solve it once with the guide',
    goal: 'You can finish a whole cube by following the step-by-step guide.',
    learn: ['What the letters mean (R, U, F and the others)', 'The layer-by-layer method'],
    practise: ['Follow the guide slowly, one layer at a time', 'Use the lab to see each move'],
  },
  {
    n: 2,
    title: 'Beginner method without the guide',
    goal: 'You can solve from memory. Times do not matter yet.',
    learn: ['The beginner algorithms by heart', 'How to recognise each situation'],
    practise: ['Solve with the timer on and accept slow times', 'Aim for solves without mistakes'],
  },
  {
    n: 3,
    title: 'Beginner method under 2 minutes',
    goal: 'Your average of 12 is under 2 minutes.',
    learn: ['Smoother turning, fewer pauses', 'Looking ahead to the next step while you turn'],
    practise: ['Many timed solves', 'Slow, smooth solves with no stopping'],
    belowMs: 120 * SECOND,
  },
  {
    n: 4,
    title: 'Cross and F2L, under 1 minute',
    goal: 'You solve the cross and the first two layers by thinking, and your Ao12 is under 1 minute.',
    learn: [
      'CFOP: Cross, F2L, OLL, PLL',
      'Solving the cross in 8 moves or fewer',
      'Pairing a corner and its edge',
    ],
    practise: ['Cross planning during inspection', 'F2L case by case, slowly', 'Timed solves'],
    belowMs: 60 * SECOND,
  },
  {
    n: 5,
    title: '2-look OLL and PLL, under 40 seconds',
    goal: 'You finish the last layer in four short steps, and your Ao12 is under 40 seconds.',
    learn: [
      '2-look OLL: 3 edge and 7 corner algorithms',
      '2-look PLL: corners, then edges',
      'Finger tricks',
    ],
    practise: ['Algorithm recall and recognition drills', 'Last-layer trainer', 'Timed solves'],
    belowMs: 40 * SECOND,
  },
  {
    n: 6,
    title: 'Under 30 seconds',
    goal: 'Your Ao12 is under 30 seconds.',
    learn: ['Lookahead: finding the next pair while you insert one', 'Fewer pauses between steps'],
    practise: ['Slow solves focused on flow', 'Timed solves', 'Reviewing your solves'],
    belowMs: 30 * SECOND,
  },
  {
    n: 7,
    title: 'Full PLL and more OLL, under 20 seconds',
    goal: 'Your Ao12 is under 20 seconds.',
    learn: [
      'All 21 PLL algorithms',
      'More OLL algorithms, a few at a time',
      'Efficient cross and F2L',
    ],
    practise: ['Spaced-repetition recall of every algorithm', 'Recognition drills', 'Timed solves'],
    belowMs: 20 * SECOND,
  },
  {
    n: 8,
    title: 'Sub-15: semi-pro territory',
    goal: 'Your Ao12 is under 15 seconds. Many cubers call this the point where they feel fast.',
    learn: [
      'The rest of OLL',
      'Efficient F2L with few rotations',
      'Reviewing solves to find what costs time',
    ],
    practise: ['Every drill, a little each day', 'Timed sessions', 'One reviewed solve each day'],
    belowMs: 15 * SECOND,
  },
];

export const MAX_STAGE = STAGES.length;

/** Timed solves that count as having done the beginner method on your own. */
export const MIN_SOLVES_FOR_STAGE_2 = 5;
/** Ao12 needs 12 solves; until then Ao5 is used, but only for the first time milestone. */
export const AO12_SOLVES = 12;

export interface RoadmapInput {
  solves: readonly Solve[];
  /** Algorithm ids marked "learned". */
  learnedIds: ReadonlySet<string>;
  /** Algorithm ids marked "learning". */
  learningIds?: ReadonlySet<string>;
  /** Chapter ids the learner has finished, if known. */
  completedChapters?: ReadonlySet<string>;
}

export interface RoadmapState {
  /** The highest stage reached, 0 when nothing has been solved yet. */
  stage: number;
  next: Stage | null;
  /** Solves that finished (not DNF). */
  solveCount: number;
  /** The latest average: Ao12 when there are 12 solves, otherwise Ao5, otherwise null. */
  currentAverage: { label: 'Ao12' | 'Ao5'; ms: number } | null;
  /** The best average over the whole history, used to place you so progress never moves back. */
  bestAverageMs: number | null;
  /** What separates you from the next stage. */
  toNext:
    | { kind: 'solves'; have: number; need: number }
    | { kind: 'average'; gapMs: number | null; needsAo12: boolean }
    | null;
  learned: { oll: number; ollTotal: number; pll: number; pllTotal: number };
  actions: RoadmapAction[];
}

function stageFromSolves(solves: readonly Solve[]): {
  stage: number;
  bestAverageMs: number | null;
} {
  const finished = solves.filter((s) => effectiveMs(s) !== null).length;
  if (finished === 0) return { stage: 0, bestAverageMs: null };
  let stage = 1;
  if (finished >= MIN_SOLVES_FOR_STAGE_2) stage = 2;

  const ao12 = solves.length >= AO12_SOLVES ? bestAverageOf(solves, AO12_SOLVES) : null;
  const ao5 = solves.length >= 5 ? bestAverageOf(solves, 5) : null;
  // Only Ao12 may place you above "under 2 minutes": five solves can be a lucky run.
  const best = ao12 ?? ao5;
  if (best !== null && best < (STAGES[2]?.belowMs ?? 0)) stage = 3;
  if (ao12 !== null) {
    for (const s of STAGES) {
      if (s.n >= 4 && s.belowMs !== undefined && ao12 < s.belowMs) stage = Math.max(stage, s.n);
    }
  }
  return { stage, bestAverageMs: best };
}

function countLearned(ids: readonly string[], learned: ReadonlySet<string>): number {
  return ids.filter((id) => learned.has(id)).length;
}

/** The next algorithms to learn, in the common order, skipping ones already learned. */
export function nextAlgorithms(learned: ReadonlySet<string>, count: number): string[] {
  return LEARNING_ORDER.filter((id) => !learned.has(id)).slice(0, count);
}

const chapter = (id: string, title: string, detail: string): RoadmapAction => ({
  id: `chapter:${id}`,
  title,
  detail,
  target: { kind: 'chapter', id },
});

const drill = (d: DrillId, title: string, detail: string): RoadmapAction => ({
  id: `drill:${d}`,
  title,
  detail,
  target: { kind: 'drill', drill: d },
});

/** The next three things to do, for a learner who has reached `stage`. */
export function recommend(input: RoadmapInput, stage: number): RoadmapAction[] {
  const done = input.completedChapters ?? new Set<string>();
  const out: RoadmapAction[] = [];
  const add = (action: RoadmapAction) => {
    if (action.target.kind === 'chapter' && done.has(action.target.id)) return;
    if (!out.some((a) => a.id === action.id)) out.push(action);
  };

  const course: RoadmapAction = {
    id: 'course',
    title: 'Follow the beginner course',
    detail: 'Start with the notation, then the layer-by-layer method, one short chapter at a time.',
    target: { kind: 'course' },
  };
  const timer = (detail: string): RoadmapAction => ({
    id: 'timer',
    title: 'Time some solves',
    detail,
    target: { kind: 'timer' },
  });

  const algorithmWork = (): RoadmapAction[] => {
    const missing = nextAlgorithms(input.learnedIds, 1);
    const first = missing[0];
    const def = first ? algorithmById(first) : undefined;
    const actions: RoadmapAction[] = [];
    if (def) {
      actions.push({
        id: `learn:${def.id}`,
        title: 'Learn {name} next',
        detail: 'Practise it on your cube, then mark it Learning or Learned in the algorithm list.',
        params: { name: def.name },
        target: { kind: 'algorithms' },
      });
    }
    return actions;
  };

  switch (stage) {
    case 0:
      add(course);
      add(timer('When you can finish a cube, time it. Slow is fine.'));
      add(
        drill(
          'cross',
          'Practise planning the cross',
          'Look at a scramble and plan the cross before you touch the cube.',
        ),
      );
      break;
    case 1:
      add(timer('Time five solves. Slow and correct beats fast and wrong.'));
      add(course);
      add(
        drill(
          'cross',
          'Practise planning the cross',
          'A few scrambles a day train your eye for the first step.',
        ),
      );
      break;
    case 2:
      add(timer('Keep solving until your last 12 average under 2 minutes.'));
      add(
        drill(
          'cross',
          'Cross trainer',
          'Solve the cross in 8 moves or fewer, then check the shortest solution.',
        ),
      );
      add(
        chapter(
          'cfop-why',
          'Why CFOP?',
          'See what changes after the layer-by-layer method, and why it is faster.',
        ),
      );
      break;
    case 3:
      add(
        chapter(
          'cfop-why',
          'Why CFOP?',
          'See what changes after the layer-by-layer method, and why it is faster.',
        ),
      );
      add(
        chapter(
          'cfop-cross',
          'Cross on the bottom',
          'Solve the cross in 8 moves or fewer and plan it during inspection.',
        ),
      );
      add(
        chapter(
          'cfop-f2l-basics',
          'F2L: pair and insert',
          'Join a corner with its edge and put the pair in together.',
        ),
      );
      add(
        drill(
          'cross',
          'Cross trainer',
          'Plan the cross during a short look, then check the shortest solution.',
        ),
      );
      add(
        chapter(
          'cfop-f2l-cases',
          'Ten basic F2L cases',
          'Each case has a short insert you can learn by seeing it work.',
        ),
      );
      break;
    case 4:
      add(
        chapter(
          'cfop-oll-2look',
          '2-look OLL',
          'Make the top face one colour in two steps: edges, then corners.',
        ),
      );
      add(
        chapter(
          'cfop-pll-2look',
          '2-look PLL',
          'Place the last layer in two steps: corners, then edges.',
        ),
      );
      for (const a of algorithmWork()) add(a);
      add(
        drill(
          'recall',
          'Recall flashcards',
          'Spaced repetition keeps the algorithms you learned fresh.',
        ),
      );
      break;
    case 5:
      add(
        chapter(
          'adv-fingertricks',
          'Finger tricks',
          'Turn smoothly: grips, regrips and fewer cube rotations.',
        ),
      );
      add(
        chapter(
          'adv-lookahead',
          'Lookahead and flow',
          'Find the next pair while you insert the current one.',
        ),
      );
      add(
        drill('last-layer', 'Last-layer trainer', 'Practise the cases you know on your own cube.'),
      );
      for (const a of algorithmWork()) add(a);
      break;
    case 6:
      add(
        chapter(
          'adv-learning-order',
          'What to learn next',
          'A sensible order for the full PLL and more OLL.',
        ),
      );
      for (const a of algorithmWork()) add(a);
      add(drill('recognise', 'Recognition quiz', 'Name the algorithm from the picture, fast.'));
      add(drill('recall', 'Recall flashcards', 'Keep every algorithm you know from fading.'));
      break;
    case 7:
      add(
        chapter(
          'adv-practice',
          'Slow solves and reviewing your solves',
          'Find what costs you time and fix one thing at a time.',
        ),
      );
      for (const a of algorithmWork()) add(a);
      add(
        drill(
          'recognise',
          'Recognition quiz',
          'Recognising the case at a glance saves more time than turning faster.',
        ),
      );
      add(
        chapter(
          'adv-beyond',
          'Beyond CFOP',
          'Honest pointers to Roux, ZZ, COLL, ZBLL, one-handed and blindfold.',
        ),
      );
      break;
    default:
      add(
        chapter(
          'adv-practice',
          'Slow solves and reviewing your solves',
          'Review one solve every day.',
        ),
      );
      add(drill('recall', 'Recall flashcards', 'Keep all your algorithms fresh.'));
      add(chapter('adv-beyond', 'Beyond CFOP', 'Ideas for what to explore next.'));
  }
  // Pad to three with general practice, never with something that was already added.
  add(drill('today', 'Case of the day', 'One last-layer case, the same for everyone today.'));
  add(drill('last-layer', 'Last-layer trainer', 'Make a case on your cube and solve it.'));
  return out.slice(0, 3);
}

export function computeRoadmap(input: RoadmapInput): RoadmapState {
  const { stage, bestAverageMs } = stageFromSolves(input.solves);
  const finished = input.solves.filter((s) => effectiveMs(s) !== null);
  const next = STAGES.find((s) => s.n === stage + 1) ?? null;

  let currentAverage: RoadmapState['currentAverage'] = null;
  if (input.solves.length >= AO12_SOLVES) {
    const avg = averageOf(input.solves, AO12_SOLVES);
    if (typeof avg === 'number') currentAverage = { label: 'Ao12', ms: avg };
  }
  if (!currentAverage && input.solves.length >= 5) {
    const avg = averageOf(input.solves, 5);
    if (typeof avg === 'number') currentAverage = { label: 'Ao5', ms: avg };
  }

  let toNext: RoadmapState['toNext'] = null;
  if (next) {
    if (next.belowMs === undefined) {
      toNext = { kind: 'solves', have: finished.length, need: MIN_SOLVES_FOR_STAGE_2 };
    } else {
      const needsAo12 = next.n >= 4 && input.solves.length < AO12_SOLVES;
      const reference = bestAverageMs;
      toNext = {
        kind: 'average',
        gapMs: reference === null || needsAo12 ? null : Math.max(0, reference - next.belowMs),
        needsAo12,
      };
    }
  }

  const oll = TWO_LOOK_OLL_IDS;
  const pll = TWO_LOOK_PLL_IDS;
  return {
    stage,
    next,
    solveCount: finished.length,
    currentAverage,
    bestAverageMs,
    toNext,
    learned: {
      oll: countLearned(oll, input.learnedIds),
      ollTotal: oll.length,
      pll: countLearned(pll, input.learnedIds),
      pllTotal: pll.length,
    },
    actions: recommend(input, stage),
  };
}

// ---- Daily routine -------------------------------------------------------------------------

export interface RoutinePart {
  minutes: number;
  title: string;
  detail: string;
}

/** A 20 to 30 minute daily routine. Short and regular beats long and rare. */
export function routineFor(stage: number): RoutinePart[] {
  if (stage <= 2) {
    return [
      {
        minutes: 10,
        title: 'Learn or revise one step',
        detail: 'Read a chapter or repeat the algorithm you find hardest.',
      },
      {
        minutes: 10,
        title: 'Solve slowly',
        detail: 'Solve the whole cube, taking your time and checking each step.',
      },
    ];
  }
  if (stage <= 4) {
    return [
      {
        minutes: 5,
        title: 'Cross drills',
        detail: 'Plan the cross for a few scrambles, then check the shortest solution.',
      },
      {
        minutes: 10,
        title: 'Slow solves',
        detail: 'Solve slowly, looking ahead for the next pair. No timer pressure.',
      },
      {
        minutes: 10,
        title: 'Timed solves',
        detail: 'Solve with the timer and let the average come down by itself.',
      },
    ];
  }
  return [
    {
      minutes: 8,
      title: 'Algorithm drills',
      detail: 'Recall flashcards, the recognition quiz and the last-layer trainer.',
    },
    { minutes: 7, title: 'Slow solves', detail: 'Focus on flow and lookahead, not on speed.' },
    { minutes: 10, title: 'Timed solves', detail: 'A session of timed solves for a steady Ao12.' },
    {
      minutes: 5,
      title: 'Review one solve',
      detail: 'Find the slowest step and pick one thing to improve.',
    },
  ];
}

export const routineMinutes = (parts: readonly RoutinePart[]) =>
  parts.reduce((sum, p) => sum + p.minutes, 0);
