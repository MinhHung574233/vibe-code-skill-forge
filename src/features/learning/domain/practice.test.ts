import { describe, expect, it } from 'vitest';
import { addDays } from '@/core/time/localDate';
import { JAVA_PATHS } from '@/features/java/domain/content';
import { TOOLS_PATHS } from '@/features/tools/domain/content';
import { missingTranslations } from '@/i18n/testing';
import {
  DAILY_COUNT,
  EMPTY_DAILY,
  MASTERED_STREAK,
  MIXED_REVIEW,
  REVIEW_COUNT,
  WEAK_SPOTS,
  currentStreak,
  dailyResultFor,
  dailySet,
  hashSeed,
  isWeak,
  lessonQuestions,
  mulberry32,
  questionId,
  recordAnswer,
  recordDaily,
  reviewSet,
  sanitizeDaily,
  sanitizeMissed,
  shuffle,
  shuffleOptions,
  topicSet,
  weakCount,
  weakSet,
  type MissedMap,
  type PracticeQuestion,
} from './practice';

const MODULES = [
  ['Java', JAVA_PATHS],
  ['Developer Tools', TOOLS_PATHS],
] as const;

describe('seeded randomness', () => {
  it('is deterministic for a seed and differs between seeds', () => {
    const a = Array.from({ length: 5 }, mulberry32(42));
    const b = Array.from({ length: 5 }, mulberry32(42));
    const c = Array.from({ length: 5 }, mulberry32(43));
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    for (const x of a) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(1);
    }
  });

  it('hashes strings stably', () => {
    expect(hashSeed('daily:2026-11-28')).toBe(hashSeed('daily:2026-11-28'));
    expect(hashSeed('a')).not.toBe(hashSeed('b'));
  });

  it('shuffles without losing or repeating items, and does not mutate the input', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    const out = shuffle(items, mulberry32(7));
    expect([...out].sort()).toEqual(items);
    expect(items).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});

describe.each(MODULES)('%s questions', (_name, paths) => {
  const pool = lessonQuestions(paths);

  it('has stable unique ids built from the lesson id and the question index', () => {
    expect(pool.length).toBe(paths.reduce((n, p) => n + p.lessons.length * 3, 0));
    expect(new Set(pool.map((q) => q.id)).size).toBe(pool.length);
    const first = paths[0]!.lessons[0]!;
    expect(pool[0]!.id).toBe(questionId(first.id, 0));
    expect(pool[0]!.lessonId).toBe(first.id);
    expect(pool[0]!.topic).toBe(first.title);
  });

  it('keeps the right answer in range and on the same text after shuffling, for every question', () => {
    for (const seed of [1, 2, 3, 99, 12345]) {
      const rng = mulberry32(seed);
      for (const q of pool) {
        const s = shuffleOptions(q, rng);
        const label = `${q.id} seed ${seed}`;
        expect(s.options.length, label).toBe(q.options.length);
        expect([...s.options].sort(), label).toEqual([...q.options].sort());
        expect(new Set(s.options).size, label).toBe(s.options.length);
        expect(s.correct >= 0 && s.correct < s.options.length, label).toBe(true);
        expect(s.options[s.correct], label).toBe(q.options[q.correct]);
      }
    }
  });

  it('actually moves the right answer around', () => {
    const q = pool[0]!;
    const positions = new Set(
      Array.from({ length: 40 }, (_, i) => shuffleOptions(q, mulberry32(i)).correct),
    );
    expect(positions.size).toBeGreaterThan(1);
  });

  it('topic drill covers a lesson, a path, and nothing for an unknown id', () => {
    const lesson = paths[0]!.lessons[0]!;
    const one = topicSet(paths, lesson.id, mulberry32(1));
    expect(one.map((q) => q.id).sort()).toEqual([0, 1, 2].map((i) => questionId(lesson.id, i)));
    const path = paths[0]!;
    const all = topicSet(paths, path.id, mulberry32(1));
    expect(all).toHaveLength(path.lessons.length * 3);
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
    expect(topicSet(paths, 'nope', mulberry32(1))).toEqual([]);
    for (const q of all) expect(q.options[q.correct]).toBeTruthy();
  });

  it('topic drill is deterministic per seed and varies between seeds', () => {
    const path = paths[0]!;
    const ids = (seed: number) => topicSet(paths, path.id, mulberry32(seed)).map((q) => q.id);
    expect(ids(5)).toEqual(ids(5));
    expect(ids(5)).not.toEqual(ids(6));
  });

  it('Daily 5 is the same all day, five distinct questions, and changes with the date', () => {
    const a = dailySet(pool, '2026-11-28');
    const b = dailySet(pool, '2026-11-28');
    expect(a).toHaveLength(DAILY_COUNT);
    expect(a).toEqual(b); // same questions in the same order with the same option order
    expect(new Set(a.map((q) => q.id)).size).toBe(DAILY_COUNT);
    expect(dailySet(pool, '2026-11-29').map((q) => q.id)).not.toEqual(a.map((q) => q.id));
    for (const q of a) expect(q.options[q.correct]).toBeTruthy();
  });

  it('Daily 5 walks every question once during a full pass of the pool', () => {
    const days = Math.floor(pool.length / DAILY_COUNT);
    const seen: string[] = [];
    for (let d = 0; d < days; d++) {
      for (const q of dailySet(pool, addDays('2026-01-01', d))) seen.push(q.id);
    }
    expect(seen).toHaveLength(pool.length);
    expect(new Set(seen).size).toBe(pool.length);
  });

  it('Daily 5 gives a full, valid set on every day of a year and for far dates', () => {
    const dates = ['2025-01-01', '2031-12-31'];
    for (let d = 0; d < 366; d++) dates.push(addDays('2026-01-01', d));
    for (const date of dates) {
      const set = dailySet(pool, date);
      expect(set, date).toHaveLength(DAILY_COUNT);
      expect(new Set(set.map((q) => q.id)).size, date).toBe(DAILY_COUNT);
      for (const q of set) expect(q.correct, `${date} ${q.id}`).toBeLessThan(q.options.length);
    }
  });
});

describe('Daily 5 with a tiny pool', () => {
  const tiny = lessonQuestions(JAVA_PATHS).slice(0, 3);
  it('gives what exists, and nothing when the pool is empty', () => {
    expect(dailySet(tiny, '2026-11-28')).toHaveLength(3);
    expect(dailySet([], '2026-11-28')).toEqual([]);
  });
});

describe('missed tracking', () => {
  it('counts seen and missed, and resets the streak on a miss', () => {
    let map: MissedMap = {};
    map = recordAnswer(map, 'q', true);
    expect(map.q).toEqual({ seen: 1, missed: 0, streak: 1 });
    expect(isWeak(map.q)).toBe(false); // never missed
    map = recordAnswer(map, 'q', false);
    expect(map.q).toEqual({ seen: 2, missed: 1, streak: 0 });
    expect(isWeak(map.q)).toBe(true);
  });

  it('leaves the weak spots after two right answers in a row, and a miss brings it back', () => {
    let map: MissedMap = recordAnswer({}, 'q', false);
    map = recordAnswer(map, 'q', true);
    expect(isWeak(map.q)).toBe(true); // one right is not enough
    map = recordAnswer(map, 'q', false);
    map = recordAnswer(map, 'q', true);
    expect(isWeak(map.q)).toBe(true); // the streak restarted
    for (let i = 1; i < MASTERED_STREAK; i++) map = recordAnswer(map, 'q', true);
    expect(isWeak(map.q)).toBe(false);
    map = recordAnswer(map, 'q', false);
    expect(isWeak(map.q)).toBe(true);
  });

  it('never mutates the previous map', () => {
    const before: MissedMap = Object.freeze({});
    const after = recordAnswer(before, 'q', false);
    expect(before).toEqual({});
    expect(after).not.toBe(before);
  });

  it('sanitizes stored data: bad shapes become empty, bad entries are dropped', () => {
    expect(sanitizeMissed(null)).toEqual({});
    expect(sanitizeMissed([1, 2])).toEqual({});
    expect(sanitizeMissed('x')).toEqual({});
    expect(
      sanitizeMissed({
        ok: { seen: 3, missed: 1, streak: 0 },
        negative: { seen: -1, missed: 0, streak: 0 },
        fraction: { seen: 1.5, missed: 0, streak: 0 },
        partial: { seen: 1 },
        text: 'no',
      }),
    ).toEqual({ ok: { seen: 3, missed: 1, streak: 0 } });
  });
});

describe('weak spots', () => {
  const pool = lessonQuestions(JAVA_PATHS);

  it('holds only questions that are still weak, most missed first, and shrinks', () => {
    let map: MissedMap = {};
    map = recordAnswer(map, pool[0]!.id, false);
    map = recordAnswer(map, pool[1]!.id, false);
    map = recordAnswer(map, pool[1]!.id, false);
    map = recordAnswer(map, pool[2]!.id, true); // seen, never missed
    expect(weakCount(pool, map)).toBe(2);
    const set = weakSet(pool, map, mulberry32(1));
    expect(set.map((q) => q.id)).toEqual([pool[1]!.id, pool[0]!.id]);
    map = recordAnswer(recordAnswer(map, pool[1]!.id, true), pool[1]!.id, true);
    expect(weakSet(pool, map, mulberry32(1)).map((q) => q.id)).toEqual([pool[0]!.id]);
  });

  it('is empty with no misses, and is capped', () => {
    expect(weakSet(pool, {}, mulberry32(1))).toEqual([]);
    const all: MissedMap = Object.fromEntries(
      pool.map((q) => [q.id, { seen: 1, missed: 1, streak: 0 }]),
    );
    expect(weakSet(pool, all, mulberry32(1))).toHaveLength(10);
    expect(weakSet(pool, all, mulberry32(1), 4)).toHaveLength(4);
  });

  it('ignores misses of questions that no longer exist', () => {
    const map: MissedMap = { 'gone:0': { seen: 1, missed: 1, streak: 0 } };
    expect(weakCount(pool, map)).toBe(0);
    expect(weakSet(pool, map, mulberry32(1))).toEqual([]);
  });
});

describe('mixed review', () => {
  const pool = lessonQuestions(JAVA_PATHS);
  const lessons = JAVA_PATHS.flatMap((p) => p.lessons);
  const lesson = (i: number) => lessons[i]!.id;
  const idsOf = (set: PracticeQuestion[]) => set.map((q) => q.id);

  it('draws ten questions, all distinct, with valid answers', () => {
    const set = reviewSet(pool, new Set(), {}, mulberry32(3));
    expect(set).toHaveLength(REVIEW_COUNT);
    expect(new Set(idsOf(set)).size).toBe(REVIEW_COUNT);
    for (const q of set) expect(q.options[q.correct]).toBeTruthy();
  });

  it('uses any lesson when none is completed', () => {
    const lessons = new Set(reviewSet(pool, new Set(), {}, mulberry32(3)).map((q) => q.lessonId));
    expect(lessons.size).toBeGreaterThan(2);
  });

  it('draws only from completed lessons when there are some', () => {
    const done = new Set([lesson(0), lesson(1), lesson(2), lesson(3)]);
    const set = reviewSet(pool, done, {}, mulberry32(3));
    expect(set).toHaveLength(REVIEW_COUNT);
    for (const q of set) expect(done.has(q.lessonId!)).toBe(true);
  });

  it('gives fewer than ten when little is completed', () => {
    const set = reviewSet(pool, new Set([lesson(0)]), {}, mulberry32(3));
    expect(idsOf(set).sort()).toEqual([0, 1, 2].map((i) => questionId(lesson(0), i)));
  });

  it('puts missed questions first', () => {
    const done = new Set([lesson(0), lesson(1), lesson(2), lesson(3)]);
    const q = (l: number, i: number) => questionId(lesson(l), i);
    let map: MissedMap = {};
    for (let l = 0; l < 4; l++) {
      for (const i of [0, 1, 2]) map = recordAnswer(map, q(l, i), true);
    }
    map = recordAnswer(map, q(2, 1), false);
    map = recordAnswer(map, q(3, 2), false);
    const set = reviewSet(pool, done, map, mulberry32(9));
    expect(idsOf(set).slice(0, 2).sort()).toEqual([q(2, 1), q(3, 2)].sort());
  });

  it('prefers unseen questions over ones already answered right', () => {
    const done = new Set([0, 1, 2, 3, 4].map(lesson));
    let map: MissedMap = {};
    for (const i of [0, 1, 2]) map = recordAnswer(map, questionId(lesson(0), i), true);
    const set = reviewSet(pool, done, map, mulberry32(9));
    expect(set).toHaveLength(REVIEW_COUNT);
    expect(idsOf(set).some((id) => id.startsWith(`${lesson(0)}:`))).toBe(false);
  });

  it('brings in a still-weak question from a lesson that is not completed', () => {
    const outside = questionId(lesson(5), 0);
    const map = recordAnswer({}, outside, false);
    const set = reviewSet(pool, new Set([lesson(0), lesson(1)]), map, mulberry32(9));
    expect(idsOf(set)[0]).toBe(outside);
  });

  it('is deterministic for a seed', () => {
    const a = reviewSet(pool, new Set(), {}, mulberry32(11));
    const b = reviewSet(pool, new Set(), {}, mulberry32(11));
    expect(a).toEqual(b);
  });
});

describe('Daily 5 result and streak', () => {
  it('starts a streak on the first completion and ignores a replay the same day', () => {
    const first = recordDaily(EMPTY_DAILY, '2026-11-28', 4, 5);
    expect(first).toEqual({
      streak: 1,
      lastDate: '2026-11-28',
      today: { date: '2026-11-28', correct: 4, total: 5 },
    });
    expect(recordDaily(first, '2026-11-28', 5, 5)).toBe(first);
    expect(dailyResultFor(first, '2026-11-28')).toEqual({ correct: 4, total: 5 });
    expect(dailyResultFor(first, '2026-11-29')).toBeNull();
  });

  it('extends on consecutive days (across month and year ends) and resets after a gap', () => {
    let s = recordDaily(EMPTY_DAILY, '2026-12-30', 3, 5);
    s = recordDaily(s, '2026-12-31', 3, 5);
    s = recordDaily(s, '2027-01-01', 3, 5);
    expect(s.streak).toBe(3);
    s = recordDaily(s, '2027-01-03', 3, 5); // skipped the 2nd
    expect(s.streak).toBe(1);
  });

  it('shows the streak until a whole day is missed', () => {
    const s = recordDaily(recordDaily(EMPTY_DAILY, '2026-11-27', 5, 5), '2026-11-28', 5, 5);
    expect(currentStreak(s, '2026-11-28')).toBe(2);
    expect(currentStreak(s, '2026-11-29')).toBe(2); // today not played yet
    expect(currentStreak(s, '2026-11-30')).toBe(0);
    expect(currentStreak(EMPTY_DAILY, '2026-11-28')).toBe(0);
  });

  it('sanitizes stored data', () => {
    expect(sanitizeDaily(null)).toEqual(EMPTY_DAILY);
    expect(sanitizeDaily('x')).toEqual(EMPTY_DAILY);
    expect(sanitizeDaily({ streak: 'a', lastDate: 'bad' })).toEqual(EMPTY_DAILY);
    const ok = {
      streak: 2,
      lastDate: '2026-11-28',
      today: { date: '2026-11-28', correct: 3, total: 5 },
    };
    expect(sanitizeDaily(ok)).toEqual(ok);
    const bad = sanitizeDaily({ ...ok, today: { date: '2026-11-28', correct: 9, total: 5 } });
    expect(bad.today).toBeNull();
  });
});

describe('shared mode definitions', () => {
  it('have a Vietnamese entry for every string', () => {
    const strings = [MIXED_REVIEW, WEAK_SPOTS].flatMap((m) => [
      m.title,
      m.summary,
      m.empty.title,
      m.empty.description,
    ]);
    expect(missingTranslations(strings)).toEqual([]);
  });

  it('build from the module paths', () => {
    const ctx = {
      paths: JAVA_PATHS,
      completed: new Set<string>(),
      missed: {},
      rng: mulberry32(1),
    };
    expect(MIXED_REVIEW.build(ctx)).toHaveLength(REVIEW_COUNT);
    expect(WEAK_SPOTS.build(ctx)).toEqual([]);
  });
});
