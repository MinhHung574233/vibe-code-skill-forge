import { describe, expect, it } from 'vitest';
import { loadTestHistory, saveTestResult, type TestResult } from './testHistory';

function memory(initial?: string) {
  let value = initial ?? null;
  return {
    getItem: () => value,
    setItem: (_key: string, next: string) => {
      value = next;
    },
  };
}

const result = (n: number): TestResult => ({
  date: `2026-01-${String(n).padStart(2, '0')}`,
  correct: n,
  total: 30,
  level: 'B1',
});

describe('English test history', () => {
  it('starts empty and keeps the newest first', () => {
    const store = memory();
    expect(loadTestHistory(store)).toEqual([]);
    saveTestResult(result(1), store);
    saveTestResult(result(2), store);
    expect(loadTestHistory(store).map((r) => r.correct)).toEqual([2, 1]);
  });

  it('keeps only the last 12', () => {
    const store = memory();
    for (let i = 1; i <= 15; i++) saveTestResult(result(i), store);
    const history = loadTestHistory(store);
    expect(history).toHaveLength(12);
    expect(history[0]?.correct).toBe(15);
  });

  it('survives broken or blocked storage', () => {
    expect(loadTestHistory(memory('{not json'))).toEqual([]);
    expect(loadTestHistory(memory('[1,{"date":"x"}]'))).toEqual([]);
    expect(loadTestHistory(null)).toEqual([]);
    expect(() => saveTestResult(result(1), null)).not.toThrow();
    const throwing = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(loadTestHistory(throwing)).toEqual([]);
    expect(() => saveTestResult(result(1), throwing)).not.toThrow();
  });
});
