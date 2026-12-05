import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CAPTURE_KEY,
  COUNT_KEY,
  LEARN_KEY,
  loadCaptureRecord,
  loadCountProgress,
  loadLearnDone,
  markLearnDone,
  recordCaptureGame,
  recordCountAnswer,
} from './practiceStore';

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe('Go practice progress in localStorage', () => {
  it('remembers lesson steps once each', () => {
    expect([...loadLearnDone()]).toEqual([]);
    markLearnDone('liberties-centre');
    markLearnDone('liberties-centre');
    markLearnDone('atari-make');
    expect([...loadLearnDone()]).toEqual(['liberties-centre', 'atari-make']);
    expect(JSON.parse(localStorage.getItem(LEARN_KEY) ?? '{}')).toEqual({
      done: ['liberties-centre', 'atari-make'],
    });
  });

  it('keeps Capture Go wins and losses per size and target under sf-go-capture', () => {
    recordCaptureGame(5, 1, true);
    recordCaptureGame(5, 1, true);
    recordCaptureGame(5, 1, false);
    recordCaptureGame(7, 3, true);
    expect(loadCaptureRecord()).toEqual({
      '5-1': { won: 2, lost: 1 },
      '7-3': { won: 1, lost: 0 },
    });
    expect(CAPTURE_KEY).toBe('sf-go-capture');
  });

  it('counts right and wrong score answers and remembers which positions were solved', () => {
    recordCountAnswer('seven-straight', false);
    recordCountAnswer('seven-straight', true);
    recordCountAnswer('seven-straight', true);
    recordCountAnswer('nine-big', true);
    expect(loadCountProgress()).toEqual({
      solved: ['seven-straight', 'nine-big'],
      right: 3,
      wrong: 1,
    });
    expect(localStorage.getItem(COUNT_KEY)).not.toBeNull();
  });

  it('ignores damaged storage and survives blocked storage', () => {
    localStorage.setItem(LEARN_KEY, '{not json');
    localStorage.setItem(
      CAPTURE_KEY,
      JSON.stringify({ '5-1': 'x', '7-1': { won: -3, lost: 'a' } }),
    );
    localStorage.setItem(COUNT_KEY, JSON.stringify([1, 2]));
    expect(loadLearnDone().size).toBe(0);
    expect(loadCaptureRecord()).toEqual({ '7-1': { won: 0, lost: 0 } });
    expect(loadCountProgress()).toEqual({ solved: [], right: 0, wrong: 0 });

    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
    });
    expect(() => markLearnDone('x')).not.toThrow();
    expect(() => recordCaptureGame(5, 1, true)).not.toThrow();
    expect(() => recordCountAnswer('x', true)).not.toThrow();
    expect(loadLearnDone().size).toBe(0);
  });
});
