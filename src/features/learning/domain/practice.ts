import { addDays, diffDays, type LocalDate } from '@/core/time/localDate';
import type { Path } from './learning';

/**
 * Practice modes for the lesson modules (Java, Developer Tools): mixed review, Daily 5, weak
 * spots and topic drills all draw on the questions already bundled with the lessons. Everything
 * here is pure: randomness comes from an injected seeded generator, so tests can pin it, and
 * nothing here records time (an app-wide tracker counts active practice automatically).
 */

/** Returns a number in [0, 1), like Math.random. */
export type Rng = () => number;

/** 32-bit FNV-1a hash of a string, for seeding. */
export function hashSeed(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Small, fast, seedable generator (mulberry32). */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates on a copy. */
export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** One question as the practice screens show it. All text is English source, translated when shown. */
export interface PracticeQuestion {
  /** Stable: lesson id + question index for lesson questions. */
  id: string;
  /** What to revisit when this is missed (English source: a lesson title or a category). */
  topic: string;
  /** Set for lesson questions, so the summary can link to the lesson. */
  lessonId?: string;
  prompt: string;
  /** Values for `{name}` placeholders in `prompt`; each is translated when shown. */
  promptArgs?: Readonly<Record<string, string>>;
  options: readonly string[];
  /** Index into `options`. */
  correct: number;
  /** Why the right answer is right. */
  explain: string;
}

export function questionId(lessonId: string, index: number): string {
  return `${lessonId}:${index}`;
}

/** Every lesson question of a content set, in content order. */
export function lessonQuestions(paths: readonly Path[]): PracticeQuestion[] {
  return paths.flatMap((path) =>
    path.lessons.flatMap((lesson) =>
      lesson.quiz.map((q, index) => ({
        id: questionId(lesson.id, index),
        topic: lesson.title,
        lessonId: lesson.id,
        prompt: q.prompt,
        options: q.options,
        correct: q.correct,
        explain: q.explain,
      })),
    ),
  );
}

/**
 * The same question with its options in a new order, and `correct` following the right answer.
 * Options are never duplicated in the bundled content, so the right answer stays unambiguous.
 */
export function shuffleOptions(q: PracticeQuestion, rng: Rng): PracticeQuestion {
  const right = q.options[q.correct];
  const options = shuffle(q.options, rng);
  return { ...q, options, correct: options.indexOf(right as string) };
}

// ---------------------------------------------------------------------------------------------
// Missed / seen tracking

/** What the learner has done with one question. */
export interface MissedEntry {
  seen: number;
  missed: number;
  /** Right answers in a row since the last miss. */
  streak: number;
}

export type MissedMap = Readonly<Record<string, MissedEntry>>;

/** A missed question leaves the weak spots after this many right answers in a row. */
export const MASTERED_STREAK = 2;

/** The map after answering `id`. Never mutates. */
export function recordAnswer(map: MissedMap, id: string, correct: boolean): MissedMap {
  const before = map[id] ?? { seen: 0, missed: 0, streak: 0 };
  const next: MissedEntry = {
    seen: before.seen + 1,
    missed: before.missed + (correct ? 0 : 1),
    streak: correct ? before.streak + 1 : 0,
  };
  return { ...map, [id]: next };
}

/** Missed at least once and not yet answered right twice in a row since. */
export function isWeak(entry: MissedEntry | undefined): boolean {
  return entry !== undefined && entry.missed > 0 && entry.streak < MASTERED_STREAK;
}

export function weakCount(pool: readonly PracticeQuestion[], map: MissedMap): number {
  return pool.filter((q) => isWeak(map[q.id])).length;
}

const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;

/** Reads stored JSON defensively: anything malformed is dropped, never thrown. */
export function sanitizeMissed(raw: unknown): MissedMap {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  const out: Record<string, MissedEntry> = {};
  for (const [id, value] of Object.entries(raw)) {
    if (typeof value !== 'object' || value === null) continue;
    const { seen, missed, streak } = value as Record<string, unknown>;
    if (isCount(seen) && isCount(missed) && isCount(streak)) out[id] = { seen, missed, streak };
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Question sets

export const REVIEW_COUNT = 10;
export const DAILY_COUNT = 5;
export const WEAK_COUNT = 10;

/** Stable sort by priority (lower first); ties keep their (already shuffled) order. */
function byPriority(
  questions: readonly PracticeQuestion[],
  priority: (q: PracticeQuestion) => number,
): PracticeQuestion[] {
  return questions
    .map((q, i) => ({ q, i, p: priority(q) }))
    .sort((a, b) => a.p - b.p || a.i - b.i)
    .map((x) => x.q);
}

/**
 * Mixed review: questions from the lessons the learner completed (any lesson when none is
 * completed yet), plus any still-weak question from elsewhere. Missed questions come first, then
 * ones never seen, then the rest.
 */
export function reviewSet(
  pool: readonly PracticeQuestion[],
  completedLessonIds: ReadonlySet<string>,
  missed: MissedMap,
  rng: Rng,
  count = REVIEW_COUNT,
): PracticeQuestion[] {
  const fromCompleted = pool.filter((q) => q.lessonId && completedLessonIds.has(q.lessonId));
  const source =
    fromCompleted.length === 0
      ? pool
      : pool.filter(
          (q) => (q.lessonId && completedLessonIds.has(q.lessonId)) || isWeak(missed[q.id]),
        );
  const ordered = byPriority(shuffle(source, rng), (q) => {
    const entry = missed[q.id];
    if (isWeak(entry)) return 0;
    return entry === undefined ? 1 : 2;
  });
  return ordered.slice(0, count).map((q) => shuffleOptions(q, rng));
}

/** Weak spots: only questions that are still weak, the most-missed first. */
export function weakSet(
  pool: readonly PracticeQuestion[],
  missed: MissedMap,
  rng: Rng,
  count = WEAK_COUNT,
): PracticeQuestion[] {
  const weak = shuffle(
    pool.filter((q) => isWeak(missed[q.id])),
    rng,
  );
  return byPriority(weak, (q) => -(missed[q.id]?.missed ?? 0))
    .slice(0, count)
    .map((q) => shuffleOptions(q, rng));
}

/** Topic drill: every question of a path or a lesson, in random order with random options. */
export function topicSet(paths: readonly Path[], topicId: string, rng: Rng): PracticeQuestion[] {
  const path = paths.find((p) => p.id === topicId);
  const lessonIds = new Set<string>(
    path
      ? path.lessons.map((l) => l.id)
      : paths.flatMap((p) => p.lessons.filter((l) => l.id === topicId).map((l) => l.id)),
  );
  const all = lessonQuestions(paths).filter((q) => q.lessonId && lessonIds.has(q.lessonId));
  return shuffle(all, rng).map((q) => shuffleOptions(q, rng));
}

const DAILY_EPOCH: LocalDate = '2026-01-01';

/**
 * Daily 5: the same questions, in the same order and option order, for everyone on a calendar
 * day. The pool is walked in a shuffled order that is re-drawn each time it runs out, so every
 * question comes round before any repeats.
 */
export function dailySet(
  pool: readonly PracticeQuestion[],
  date: LocalDate,
  count = DAILY_COUNT,
): PracticeQuestion[] {
  const n = pool.length;
  if (n === 0) return [];
  const want = Math.min(count, n);
  const orders = new Map<number, PracticeQuestion[]>();
  const orderOf = (cycle: number): PracticeQuestion[] => {
    let order = orders.get(cycle);
    if (!order) {
      order = shuffle(pool, mulberry32(hashSeed(`daily-cycle:${cycle}`)));
      orders.set(cycle, order);
    }
    return order;
  };
  const start = diffDays(DAILY_EPOCH, date) * count;
  const picked: PracticeQuestion[] = [];
  const seen = new Set<string>();
  for (let p = start; picked.length < want && p < start + count + n; p++) {
    const cycle = Math.floor(p / n);
    const q = orderOf(cycle)[p - cycle * n] as PracticeQuestion;
    if (!seen.has(q.id)) {
      seen.add(q.id);
      picked.push(q);
    }
  }
  return picked.map((q) =>
    shuffleOptions(q, mulberry32(hashSeed(`daily-options:${date}:${q.id}`))),
  );
}

// ---------------------------------------------------------------------------------------------
// Daily 5 result and streak

export interface DailyState {
  /** Consecutive days completed, up to and including `lastDate`. */
  streak: number;
  lastDate: LocalDate | null;
  /** Result of the first completion on that day. */
  today: { date: LocalDate; correct: number; total: number } | null;
}

export const EMPTY_DAILY: DailyState = { streak: 0, lastDate: null, today: null };

/** Remembers the first completion of a day; replaying the same day changes nothing. */
export function recordDaily(
  state: DailyState,
  date: LocalDate,
  correct: number,
  total: number,
): DailyState {
  if (state.lastDate === date) return state;
  const continues = state.lastDate !== null && state.lastDate === addDays(date, -1);
  return {
    streak: continues ? state.streak + 1 : 1,
    lastDate: date,
    today: { date, correct, total },
  };
}

/** The streak to show: it lapses when yesterday was missed. */
export function currentStreak(state: DailyState, today: LocalDate): number {
  if (state.lastDate === null) return 0;
  return state.lastDate === today || state.lastDate === addDays(today, -1) ? state.streak : 0;
}

/** Today's remembered result, or null when Daily 5 has not been finished today. */
export function dailyResultFor(
  state: DailyState,
  today: LocalDate,
): { correct: number; total: number } | null {
  if (!state.today || state.today.date !== today) return null;
  return { correct: state.today.correct, total: state.today.total };
}

const isDate = (v: unknown): v is LocalDate =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

export function sanitizeDaily(raw: unknown): DailyState {
  if (typeof raw !== 'object' || raw === null) return EMPTY_DAILY;
  const { streak, lastDate, today } = raw as Record<string, unknown>;
  const state: DailyState = {
    streak: isCount(streak) ? streak : 0,
    lastDate: isDate(lastDate) ? lastDate : null,
    today: null,
  };
  if (typeof today === 'object' && today !== null) {
    const { date, correct, total } = today as Record<string, unknown>;
    if (isDate(date) && isCount(correct) && isCount(total) && correct <= total) {
      state.today = { date, correct, total };
    }
  }
  return state.lastDate === null ? EMPTY_DAILY : state;
}

// ---------------------------------------------------------------------------------------------
// Mode definitions

export interface PracticeContext {
  paths: readonly Path[];
  completed: ReadonlySet<string>;
  missed: MissedMap;
  rng: Rng;
}

/** A practice mode the module home links to. Text is English source, translated when shown. */
export interface PracticeMode {
  id: string;
  title: string;
  summary: string;
  build: (ctx: PracticeContext) => PracticeQuestion[];
  /** Shown when `build` returns nothing. */
  empty: { title: string; description: string };
}

export const MIXED_REVIEW: PracticeMode = {
  id: 'review',
  title: 'Mixed review',
  summary: '10 questions from the lessons you have completed, missed ones first.',
  build: ({ paths, completed, missed, rng }) =>
    reviewSet(lessonQuestions(paths), completed, missed, rng),
  empty: {
    title: 'No questions yet',
    description: 'Complete a lesson and its questions will appear here.',
  },
};

export const WEAK_SPOTS: PracticeMode = {
  id: 'weak',
  title: 'Weak spots',
  summary: 'Questions you missed. Answer one right twice in a row and it leaves the list.',
  build: ({ paths, missed, rng }) => weakSet(lessonQuestions(paths), missed, rng),
  empty: {
    title: 'No weak spots yet',
    description:
      'When you miss a lesson question, it shows up here until you get it right twice in a row.',
  },
};
