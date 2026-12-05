import { describe, expect, it } from 'vitest';
import { loadRecords, recordRun } from './practiceRecords';

function memoryStore(initial?: string) {
  let value: string | null = initial ?? null;
  return {
    getItem: () => value,
    setItem: (_k: string, v: string) => {
      value = v;
    },
    get value() {
      return value;
    },
  };
}

describe('practice records', () => {
  it('starts empty and survives garbage', () => {
    expect(loadRecords(memoryStore())).toEqual({});
    expect(loadRecords(memoryStore('not json'))).toEqual({});
    expect(loadRecords(memoryStore('[1,2]'))).toEqual({});
    expect(loadRecords(memoryStore('{"cloze":{"bestCorrect":"x"}}'))).toEqual({});
    expect(loadRecords(null)).toEqual({});
  });

  it('keeps the best score and streak per mode and counts plays', () => {
    const store = memoryStore();
    const first = recordRun('cloze', { correct: 6, total: 10, streak: 3 }, store);
    expect(first.newBest).toBe(false); // the first run has nothing to beat
    expect(first.record).toMatchObject({ bestCorrect: 6, bestTotal: 10, bestStreak: 3, plays: 1 });

    const worse = recordRun('cloze', { correct: 4, total: 10, streak: 5 }, store);
    expect(worse.newBest).toBe(false);
    expect(worse.record).toMatchObject({ bestCorrect: 6, bestStreak: 5, plays: 2 });

    const better = recordRun('cloze', { correct: 9, total: 10, streak: 4 }, store);
    expect(better.newBest).toBe(true);
    expect(better.record).toMatchObject({ bestCorrect: 9, bestStreak: 5, plays: 3 });

    expect(loadRecords(store).spelling).toBeUndefined();
    recordRun('spelling', { correct: 1, total: 2, streak: 1 }, store);
    expect(loadRecords(store).cloze?.bestCorrect).toBe(9);
    expect(loadRecords(store).spelling?.bestTotal).toBe(2);
  });

  it('compares by percentage, so a 20-question round and a 10-question one can be compared', () => {
    const store = memoryStore();
    recordRun('speed', { correct: 8, total: 10, streak: 2 }, store);
    const run = recordRun('speed', { correct: 15, total: 20, streak: 2 }, store);
    expect(run.newBest).toBe(false);
    expect(run.record.bestCorrect).toBe(8);
  });

  it('never throws when storage is full or blocked', () => {
    const broken = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(() => recordRun('weak', { correct: 1, total: 1, streak: 1 }, broken)).not.toThrow();
    expect(loadRecords(broken)).toEqual({});
  });
});
