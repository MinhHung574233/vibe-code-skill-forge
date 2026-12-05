import { describe, expect, it } from 'vitest';
import {
  COMPASS_KEY,
  MAX_SNAPSHOTS,
  clearCompass,
  latestSnapshot,
  loadCompass,
  localDate,
  saveSnapshot,
  type CompassStore,
} from './compassStore';
import { COMPASS_SKILLS, PREFERENCE_ITEMS } from '../domain/compass';

function memoryStore(initial?: string): CompassStore & { raw: () => string | null } {
  let value: string | null = initial ?? null;
  return {
    getItem: () => value,
    setItem: (_k, v) => {
      value = v;
    },
    removeItem: () => {
      value = null;
    },
    raw: () => value,
  };
}

const blocked: CompassStore = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  },
  removeItem: () => {
    throw new Error('blocked');
  },
};

const ratings = Object.fromEntries(COMPASS_SKILLS.map((s) => [s.id, 3]));
const preferences = Object.fromEntries(PREFERENCE_ITEMS.map((p) => [p.id, 'a' as const]));
const input = (date: string, sa = 50, em = 40) => ({ ratings, preferences, sa, em, date });

describe('compass store', () => {
  it('starts empty', () => {
    expect(loadCompass(memoryStore())).toEqual({ v: 1, snapshots: [] });
    expect(latestSnapshot(loadCompass(memoryStore()))).toBeNull();
  });

  it('round-trips a snapshot', () => {
    const store = memoryStore();
    saveSnapshot(input('2026-12-05', 62, 48), store);
    const state = loadCompass(store);
    expect(state.snapshots).toEqual([{ date: '2026-12-05', ratings, preferences, sa: 62, em: 48 }]);
    expect(JSON.parse(store.raw()!)).toMatchObject({ v: 1 });
    expect(latestSnapshot(state)?.sa).toBe(62);
  });

  it('keeps snapshots oldest first and replaces one taken on the same day', () => {
    const store = memoryStore();
    saveSnapshot(input('2026-12-05', 10, 10), store);
    saveSnapshot(input('2026-11-01', 5, 5), store);
    saveSnapshot(input('2026-12-05', 70, 60), store);
    const state = loadCompass(store);
    expect(state.snapshots.map((s) => [s.date, s.sa])).toEqual([
      ['2026-11-01', 5],
      ['2026-12-05', 70],
    ]);
  });

  it('keeps only the newest 12 snapshots', () => {
    const store = memoryStore();
    for (let month = 1; month <= 12; month++) {
      for (const year of [2025, 2026]) {
        saveSnapshot(input(`${year}-${String(month).padStart(2, '0')}-01`, month), store);
      }
    }
    const state = loadCompass(store);
    expect(state.snapshots).toHaveLength(MAX_SNAPSHOTS);
    expect(state.snapshots[0]?.date).toBe('2026-01-01');
    expect(latestSnapshot(state)?.date).toBe('2026-12-01');
  });

  it.each([
    ['not json', '{oops'],
    ['an array', '[]'],
    ['null', 'null'],
    ['a string', '"hello"'],
    ['another version', JSON.stringify({ v: 2, snapshots: [input('2026-12-05')] })],
    ['no version', JSON.stringify({ snapshots: [input('2026-12-05')] })],
    ['snapshots not a list', JSON.stringify({ v: 1, snapshots: {} })],
  ])('treats %s as empty', (_name, raw) => {
    expect(loadCompass(memoryStore(raw))).toEqual({ v: 1, snapshots: [] });
  });

  it('drops invalid snapshots and keeps the good ones', () => {
    const good = input('2026-12-05');
    const raw = JSON.stringify({
      v: 1,
      snapshots: [
        good,
        { ...good, date: 'yesterday' },
        { ...good, date: '2026-12-06', ratings: { 'java-spring': 9 } },
        { ...good, date: '2026-12-07', ratings: { 'java-spring': 2.5 } },
        { ...good, date: '2026-12-08', preferences: { afternoon: 'c' } },
        { ...good, date: '2026-12-09', sa: 250 },
        { ...good, date: '2026-12-10', ratings: {} },
        { ...good, date: '2026-12-11', ratings: { unknownSkill: 3 } },
        'junk',
        null,
      ],
    });
    expect(loadCompass(memoryStore(raw)).snapshots.map((s) => s.date)).toEqual(['2026-12-05']);
  });

  it('ignores unknown skill ids inside an otherwise valid snapshot', () => {
    const raw = JSON.stringify({
      v: 1,
      snapshots: [{ ...input('2026-12-05'), ratings: { 'java-spring': 4, gone: 2 } }],
    });
    expect(loadCompass(memoryStore(raw)).snapshots[0]?.ratings).toEqual({ 'java-spring': 4 });
  });

  it('never throws when storage is blocked and still returns the new state', () => {
    expect(loadCompass(blocked)).toEqual({ v: 1, snapshots: [] });
    const state = saveSnapshot(input('2026-12-05'), blocked);
    expect(state.snapshots).toHaveLength(1);
    expect(() => clearCompass(blocked)).not.toThrow();
    expect(loadCompass(null)).toEqual({ v: 1, snapshots: [] });
    expect(saveSnapshot(input('2026-12-05'), null).snapshots).toHaveLength(1);
  });

  it('refuses to store an invalid snapshot', () => {
    const store = memoryStore();
    const state = saveSnapshot({ ...input('not-a-date') }, store);
    expect(state.snapshots).toEqual([]);
    expect(store.raw()).toBeNull();
  });

  it('clears the data', () => {
    const store = memoryStore();
    saveSnapshot(input('2026-12-05'), store);
    clearCompass(store);
    expect(store.raw()).toBeNull();
  });

  it('uses the documented localStorage key by default', () => {
    localStorage.clear();
    saveSnapshot(input('2026-12-05'));
    expect(JSON.parse(localStorage.getItem(COMPASS_KEY)!)).toMatchObject({ v: 1 });
    expect(loadCompass().snapshots).toHaveLength(1);
    localStorage.clear();
  });

  it('formats the local date as YYYY-MM-DD', () => {
    expect(localDate(new Date(2026, 11, 5))).toBe('2026-12-05');
    expect(localDate(new Date(2026, 0, 9))).toBe('2026-01-09');
  });
});
