import { t } from '@/i18n/core';

/**
 * Career compass: a self-assessment. Pure logic only (no React, no storage). The result is a
 * mirror, not a verdict: it shows where the learner stands against two tracks, Solution Architect
 * (SA) and Engineering Manager (EM), and which lessons would close the biggest gaps.
 */

export type Track = 'sa' | 'em';
export type Lean = Track | 'both';
export type SkillGroup = 'technical' | 'architecture' | 'leadership' | 'core';
export type CompassTool = 'glossary' | 'interview' | 'templates';
export type Choice = 'a' | 'b';

/** Ids of the learning paths in the Career Growth module. Only ids: the content lives elsewhere. */
export const PATH_IDS = [
  'sa-mindset',
  'sa-design',
  'sa-platform',
  'sa-communication',
  'em-lead',
  'em-team',
  'em-delivery',
  'em-people',
  'core-communication',
  'core-thinking',
  'core-habits',
] as const;
export type PathId = (typeof PATH_IDS)[number];

/** English names of the paths, translated with `t()` where shown. */
export const PATH_NAMES: Record<PathId, string> = {
  'sa-mindset': 'Solution architect: mindset',
  'sa-design': 'Solution architect: design',
  'sa-platform': 'Solution architect: platform and cloud',
  'sa-communication': 'Solution architect: communication',
  'em-lead': 'Engineering manager: leading',
  'em-team': 'Engineering manager: building a team',
  'em-delivery': 'Engineering manager: delivery',
  'em-people': 'Engineering manager: people',
  'core-communication': 'Core skills: communication',
  'core-thinking': 'Core skills: thinking',
  'core-habits': 'Core skills: habits',
};

export const TOOL_PATHS: Record<CompassTool, string> = {
  glossary: '/practice/growth/glossary',
  interview: '/practice/growth/interview',
  templates: '/practice/growth/templates',
};

export const pathUrl = (id: PathId): string => `/practice/growth/path/${id}`;

export const GROUPS: readonly SkillGroup[] = ['technical', 'architecture', 'leadership', 'core'];

/** English group names (translated with `t()` where shown). */
export const GROUP_LABELS: Record<SkillGroup, string> = {
  technical: 'Technical depth',
  architecture: 'Architecture and design',
  leadership: 'Leading people and delivery',
  core: 'Core skills',
};

export interface CompassSkill {
  id: string;
  label: string;
  group: SkillGroup;
  /** What a 5 looks like, in one sentence. */
  description: string;
  /** How much this skill matters for each track, 0 (not at all) to 3 (central). */
  weights: { sa: number; em: number };
  /** The learning paths that train it. */
  paths: readonly PathId[];
  /** Other tools worth opening when this skill is a gap. */
  tools: readonly CompassTool[];
}

export const COMPASS_SKILLS: readonly CompassSkill[] = [
  {
    id: 'java-spring',
    label: 'Java and Spring depth',
    group: 'technical',
    description:
      'You know the JVM and Spring Boot well enough to explain why things break and to guide others.',
    weights: { sa: 1, em: 0 },
    paths: ['sa-design'],
    tools: ['glossary'],
  },
  {
    id: 'data-modelling',
    label: 'Databases and data modelling',
    group: 'technical',
    description:
      'You choose the right store and shape the data model, indexes and migrations for how the data will really be used.',
    weights: { sa: 3, em: 0 },
    paths: ['sa-design'],
    tools: ['glossary'],
  },
  {
    id: 'cloud-infra',
    label: 'Cloud and infrastructure',
    group: 'technical',
    description:
      'You can design a deployment on the cloud, with networking, scaling and cost in mind, and explain the choices.',
    weights: { sa: 3, em: 0 },
    paths: ['sa-platform'],
    tools: ['glossary'],
  },
  {
    id: 'security',
    label: 'Security basics',
    group: 'technical',
    description:
      'You build authentication, secrets handling and data protection into a design from the start.',
    weights: { sa: 2, em: 1 },
    paths: ['sa-platform'],
    tools: ['glossary'],
  },
  {
    id: 'observability',
    label: 'Observability and reliability',
    group: 'technical',
    description:
      'You set up logs, metrics and alerts so that problems are found early, and you run blameless post-mortems.',
    weights: { sa: 2, em: 1 },
    paths: ['sa-platform', 'em-delivery'],
    tools: ['templates'],
  },
  {
    id: 'system-design',
    label: 'System design',
    group: 'architecture',
    description:
      'You break a vague business need into services and components that can be built, scaled and changed.',
    weights: { sa: 3, em: 0 },
    paths: ['sa-design', 'sa-mindset'],
    tools: ['interview', 'glossary'],
  },
  {
    id: 'api-integration',
    label: 'API and integration design',
    group: 'architecture',
    description:
      'You design clear, versioned APIs and integrations between systems that survive change and failure.',
    weights: { sa: 3, em: 0 },
    paths: ['sa-design', 'sa-platform'],
    tools: ['glossary'],
  },
  {
    id: 'trade-offs',
    label: 'Weighing trade-offs',
    group: 'architecture',
    description:
      'You compare options against cost, risk and time, and say plainly what each choice gives up.',
    weights: { sa: 3, em: 1 },
    paths: ['sa-mindset', 'core-thinking'],
    tools: ['interview'],
  },
  {
    id: 'design-docs',
    label: 'Writing design docs',
    group: 'architecture',
    description:
      'You write short design docs and decision records that others can review, challenge and act on.',
    weights: { sa: 3, em: 1 },
    paths: ['sa-communication'],
    tools: ['templates'],
  },
  {
    id: 'design-review',
    label: 'Reviewing designs and code',
    group: 'architecture',
    description:
      'You review the designs and code of others with kind, specific feedback that improves both the work and the author.',
    weights: { sa: 2, em: 2 },
    paths: ['sa-mindset', 'em-team'],
    tools: ['interview'],
  },
  {
    id: 'estimation',
    label: 'Estimation and planning',
    group: 'leadership',
    description:
      'You break work into pieces, give honest ranges, and adjust the plan early when reality changes.',
    weights: { sa: 1, em: 3 },
    paths: ['em-delivery'],
    tools: ['templates'],
  },
  {
    id: 'mentoring',
    label: 'Mentoring and coaching',
    group: 'leadership',
    description:
      'You help others grow by asking good questions, not only giving answers, and they get better because of it.',
    weights: { sa: 0, em: 3 },
    paths: ['em-people'],
    tools: ['templates'],
  },
  {
    id: 'feedback',
    label: 'Giving feedback',
    group: 'leadership',
    description:
      'You give clear, kind and timely feedback, including hard messages, and people leave the talk knowing what to do.',
    weights: { sa: 0, em: 3 },
    paths: ['em-people', 'core-communication'],
    tools: ['templates'],
  },
  {
    id: 'hiring',
    label: 'Hiring and interviewing',
    group: 'leadership',
    description:
      'You run structured interviews, judge candidates fairly and help build a balanced team.',
    weights: { sa: 0, em: 3 },
    paths: ['em-team'],
    tools: ['interview'],
  },
  {
    id: 'conflict',
    label: 'Conflict handling',
    group: 'leadership',
    description:
      'You stay calm when people disagree, find what each side needs and help them reach a decision.',
    weights: { sa: 0, em: 3 },
    paths: ['em-people', 'core-communication'],
    tools: [],
  },
  {
    id: 'prioritisation',
    label: 'Prioritisation and saying no',
    group: 'leadership',
    description:
      'You pick the few things that matter most and say no to the rest in a way people accept.',
    weights: { sa: 1, em: 3 },
    paths: ['em-delivery', 'core-thinking'],
    tools: [],
  },
  {
    id: 'delegation',
    label: 'Delegation',
    group: 'leadership',
    description:
      'You hand over real ownership with clear goals, and you check in without taking the work back.',
    weights: { sa: 0, em: 3 },
    paths: ['em-lead', 'em-team'],
    tools: ['templates'],
  },
  {
    id: 'meetings',
    label: 'Running meetings',
    group: 'leadership',
    description:
      'Your meetings have a purpose, an agenda and clear next steps, and people are glad to attend.',
    weights: { sa: 0, em: 2 },
    paths: ['em-lead', 'core-communication'],
    tools: ['templates'],
  },
  {
    id: 'stakeholders',
    label: 'Stakeholder communication',
    group: 'core',
    description:
      'You explain technical matters to business people in their language and keep them informed without surprises.',
    weights: { sa: 2, em: 3 },
    paths: ['sa-communication', 'core-communication'],
    tools: [],
  },
  {
    id: 'influence',
    label: 'Influencing without authority',
    group: 'core',
    description:
      'You move other teams and leaders towards a good decision through trust and evidence, not rank.',
    weights: { sa: 3, em: 2 },
    paths: ['sa-communication', 'em-lead'],
    tools: [],
  },
  {
    id: 'learning-speed',
    label: 'Learning speed',
    group: 'core',
    description:
      'You pick up a new technology or domain quickly and turn what you learn into something others can use.',
    weights: { sa: 2, em: 2 },
    paths: ['core-habits'],
    tools: ['glossary'],
  },
  {
    id: 'ambiguity',
    label: 'Handling ambiguity',
    group: 'core',
    description:
      'You stay productive when the goal is unclear: you ask the right questions, make assumptions visible and move forward.',
    weights: { sa: 3, em: 2 },
    paths: ['core-thinking', 'sa-mindset'],
    tools: [],
  },
];

export interface PreferenceOption {
  label: string;
  /** Which track this choice leans towards. */
  track: Track;
}

export interface PreferenceItem {
  id: string;
  prompt: string;
  a: PreferenceOption;
  b: PreferenceOption;
}

/** What energises you: ten scenarios, two choices each. The choices alternate sides on purpose. */
export const PREFERENCE_ITEMS: readonly PreferenceItem[] = [
  {
    id: 'afternoon',
    prompt: 'You have a free afternoon at work. What sounds better?',
    a: { label: 'Sketch an architecture for a new idea', track: 'sa' },
    b: { label: 'Catch up with a teammate who is struggling', track: 'em' },
  },
  {
    id: 'incident',
    prompt: 'A production incident is over. What do you want to do next?',
    a: { label: 'Run the post-mortem so the team learns and feels safe', track: 'em' },
    b: { label: 'Find the root cause and redesign the weak part', track: 'sa' },
  },
  {
    id: 'stretch',
    prompt: 'You are offered a stretch assignment. Which one?',
    a: { label: 'Own the technical direction of a platform', track: 'sa' },
    b: { label: 'Lead a team of five to deliver a product', track: 'em' },
  },
  {
    id: 'conference',
    prompt: 'At a conference, which talk do you pick?',
    a: { label: 'Growing engineers and keeping a team healthy', track: 'em' },
    b: { label: 'Scaling a data platform to a billion events a day', track: 'sa' },
  },
  {
    id: 'newcomer',
    prompt: 'A new colleague joins the team. What do you offer first?',
    a: { label: 'A walk through the system design and why it looks this way', track: 'sa' },
    b: { label: 'A plan for their first month and regular check-ins', track: 'em' },
  },
  {
    id: 'disagreement',
    prompt: 'Two senior engineers disagree about an approach. What do you do?',
    a: { label: 'Facilitate the talk until they find common ground', track: 'em' },
    b: { label: 'Write up the options and trade-offs so the decision is clear', track: 'sa' },
  },
  {
    id: 'late-project',
    prompt: 'A big project is behind schedule. Where do you step in?',
    a: { label: 'Find the technical blocker and remove it', track: 'sa' },
    b: { label: 'Re-plan the scope and talk to stakeholders about the options', track: 'em' },
  },
  {
    id: 'year-end',
    prompt: 'Which win would feel best at the end of the year?',
    a: { label: 'A teammate you coached gets promoted', track: 'em' },
    b: { label: 'A system you designed runs smoothly under heavy load', track: 'sa' },
  },
  {
    id: 'calendar',
    prompt: 'What would you like your calendar to look like next week?',
    a: { label: 'Mostly deep work: design, reading and prototypes', track: 'sa' },
    b: { label: 'Mostly conversations: one-to-ones, planning and hiring', track: 'em' },
  },
  {
    id: 'hard-decision',
    prompt: 'A decision is hard. What do you reach for first?',
    a: { label: 'Talk to the people affected to learn what they need', track: 'em' },
    b: { label: 'Compare the options on paper against the requirements', track: 'sa' },
  },
];

export type Ratings = Readonly<Record<string, number>>;
export type Preferences = Readonly<Record<string, Choice>>;

export const MIN_RATING = 1;
export const MAX_RATING = 5;

/** How far apart (in points of the combined lean score, -100..100) before one track wins. */
export const LEAN_MARGIN = 12;
/** How much the "what energises you" answers count against current skills in the lean. */
const PREFERENCE_SHARE = 0.6;

export const skillById = (id: string): CompassSkill | undefined =>
  COMPASS_SKILLS.find((s) => s.id === id);

/** A rating clamped to 1..5; anything else (missing, NaN) counts as 1 ("not yet"). */
export function normaliseRating(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return MIN_RATING;
  return Math.min(MAX_RATING, Math.max(MIN_RATING, Math.round(value)));
}

export interface Gap {
  skillId: string;
  rating: number;
  weight: number;
  /** weight x (5 - rating): the bigger, the more this skill holds the track back. */
  gap: number;
}

export interface Recommendation {
  /** Path ids, the most useful first. */
  paths: PathId[];
  tools: CompassTool[];
}

export interface CompassResult {
  /** Average rating (1..5, one decimal) for each group. */
  groups: Record<SkillGroup, number>;
  /** Weighted share of the maximum, 0..100: 1 on every skill is 0, 5 on every skill is 100. */
  readiness: Record<Track, number>;
  lean: Lean;
  /** Combined lean score, -100 (EM) to 100 (SA). */
  leanScore: number;
  preferences: { sa: number; em: number; answered: number };
  /** The five biggest gaps for each track, biggest first. */
  gaps: Record<Track, Gap[]>;
  recommendations: Record<Track, Recommendation>;
  /** Plain-language reading of the result, already translated. */
  summary: string;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

function readinessFor(track: Track, ratings: Ratings): number {
  let earned = 0;
  let max = 0;
  for (const skill of COMPASS_SKILLS) {
    const w = skill.weights[track];
    earned += w * (normaliseRating(ratings[skill.id]) - MIN_RATING);
    max += w * (MAX_RATING - MIN_RATING);
  }
  return max === 0 ? 0 : (earned / max) * 100;
}

/** The biggest gaps for a track: weight x (5 - rating), ties broken by weight then skill order. */
export function topGaps(track: Track, ratings: Ratings, count = 5): Gap[] {
  return COMPASS_SKILLS.map((skill, order) => {
    const rating = normaliseRating(ratings[skill.id]);
    const weight = skill.weights[track];
    return { skillId: skill.id, rating, weight, gap: weight * (MAX_RATING - rating), order };
  })
    .filter((g) => g.gap > 0)
    .sort((x, y) => y.gap - x.gap || y.weight - x.weight || x.order - y.order)
    .slice(0, count)
    .map(({ skillId, rating, weight, gap }) => ({ skillId, rating, weight, gap }));
}

/** Paths and tools that train the given gaps, ranked by how much gap they cover. */
export function recommend(gaps: readonly Gap[]): Recommendation {
  const pathScore = new Map<PathId, number>();
  const toolScore = new Map<CompassTool, number>();
  for (const g of gaps) {
    const skill = skillById(g.skillId);
    if (!skill) continue;
    for (const p of skill.paths) pathScore.set(p, (pathScore.get(p) ?? 0) + g.gap);
    for (const tool of skill.tools) toolScore.set(tool, (toolScore.get(tool) ?? 0) + g.gap);
  }
  const rank = <K extends string>(scores: Map<K, number>): K[] =>
    [...scores.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([k]) => k);
  return { paths: rank(pathScore), tools: rank(toolScore) };
}

function preferenceTally(preferences: Preferences) {
  let sa = 0;
  let em = 0;
  for (const item of PREFERENCE_ITEMS) {
    const choice = preferences[item.id];
    if (choice !== 'a' && choice !== 'b') continue;
    if (item[choice].track === 'sa') sa += 1;
    else em += 1;
  }
  return { sa, em, answered: sa + em };
}

function leanFrom(score: number): Lean {
  if (Math.abs(score) < LEAN_MARGIN) return 'both';
  return score > 0 ? 'sa' : 'em';
}

function describe(
  lean: Lean,
  readiness: Record<Track, number>,
  groups: Record<SkillGroup, number>,
): string {
  const params = { sa: Math.round(readiness.sa), em: Math.round(readiness.em) };
  const first =
    lean === 'sa'
      ? t(
          'You lean towards Solution Architect: design and technical breadth energise you, and your skills are at {sa} percent for that track against {em} percent for Engineering Manager.',
          params,
        )
      : lean === 'em'
        ? t(
            'You lean towards Engineering Manager: people and delivery energise you, and your skills are at {em} percent for that track against {sa} percent for Solution Architect.',
            params,
          )
        : t(
            'You sit between the two tracks: Solution Architect {sa} percent, Engineering Manager {em} percent. Tech lead, staff and principal roles blend both, so you do not have to choose yet.',
            params,
          );

  const ranked = [...GROUPS].sort((x, y) => groups[y] - groups[x]);
  const best = ranked[0] ?? 'technical';
  const weakest = ranked[ranked.length - 1] ?? 'core';
  const strengths = t(
    'Your strongest area is {best} (average {bestAvg} of 5) and the most room to grow is in {weakest} (average {weakestAvg} of 5).',
    {
      best: t(GROUP_LABELS[best]),
      bestAvg: groups[best],
      weakest: t(GROUP_LABELS[weakest]),
      weakestAvg: groups[weakest],
    },
  );
  const mirror = t(
    'This is a mirror, not a verdict. Many people do both, as a tech lead, staff engineer or principal, and ratings change as you learn.',
  );
  return `${first} ${strengths} ${mirror}`;
}

/** Scores a self-assessment. Missing ratings count as 1; missing preference answers are skipped. */
export function scoreCompass(ratings: Ratings, preferences: Preferences = {}): CompassResult {
  const groups = {} as Record<SkillGroup, number>;
  for (const group of GROUPS) {
    const inGroup = COMPASS_SKILLS.filter((s) => s.group === group);
    const total = inGroup.reduce((sum, s) => sum + normaliseRating(ratings[s.id]), 0);
    groups[group] = inGroup.length === 0 ? 0 : round1(total / inGroup.length);
  }

  const saRaw = readinessFor('sa', ratings);
  const emRaw = readinessFor('em', ratings);
  const tally = preferenceTally(preferences);
  const skillLean = saRaw - emRaw;
  const interestLean = tally.answered === 0 ? 0 : ((tally.sa - tally.em) / tally.answered) * 100;
  const leanScore =
    tally.answered === 0
      ? skillLean
      : PREFERENCE_SHARE * interestLean + (1 - PREFERENCE_SHARE) * skillLean;

  const readiness = { sa: Math.round(saRaw), em: Math.round(emRaw) };
  const lean = leanFrom(leanScore);
  const gaps = { sa: topGaps('sa', ratings), em: topGaps('em', ratings) };

  return {
    groups,
    readiness,
    lean,
    leanScore: Math.round(leanScore * 10) / 10,
    preferences: tally,
    gaps,
    recommendations: { sa: recommend(gaps.sa), em: recommend(gaps.em) },
    summary: describe(lean, readiness, groups),
  };
}

/** Every English string the compass shows from data (for the translation test). */
export function compassStrings(): string[] {
  return [
    ...Object.values(GROUP_LABELS),
    ...Object.values(PATH_NAMES),
    ...COMPASS_SKILLS.flatMap((s) => [s.label, s.description]),
    ...PREFERENCE_ITEMS.flatMap((p) => [p.prompt, p.a.label, p.b.label]),
  ];
}
