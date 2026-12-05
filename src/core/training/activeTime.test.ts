import { describe, expect, it } from 'vitest';
import {
  AUTO_TIME_MODULES,
  IDLE_CUTOFF_MS,
  MAX_AUTO_SESSION_MS,
  autoSessionId,
  initialState,
  interact,
  isAutoSessionId,
  mergePending,
  mergeSpans,
  moduleFromPath,
  pendingKey,
  planAutoSession,
  removePending,
  setModule,
  setVisible,
  settle,
  spanMs,
  splitByLocalDate,
  subtractSpans,
  takeFirstMs,
  type Span,
  type TrackerState,
} from './activeTime';

const SEC = 1000;
const MIN = 60_000;
const at = (h: number, m = 0, s = 0, date = 25) => new Date(2026, 10, date, h, m, s).getTime();
const DATE = '2026-11-25';

/** Total active seconds credited to a module on a date. */
const seconds = (state: TrackerState, moduleId: string, date = DATE) =>
  spanMs(state.pending[pendingKey(moduleId, date)]?.spans ?? []) / 1000;

describe('moduleFromPath', () => {
  it.each(AUTO_TIME_MODULES)('recognises %s', (id) => {
    expect(moduleFromPath(`/practice/${id}`)).toBe(id);
    expect(moduleFromPath(`/practice/${id}/play/3`)).toBe(id);
  });

  it('is null for every other screen', () => {
    for (const path of [
      '/',
      '/skills',
      '/skills/abc',
      '/practice',
      '/practice/session',
      '/progress',
    ]) {
      expect(moduleFromPath(path)).toBeNull();
    }
    expect(moduleFromPath('/practice/unknown/x')).toBeNull();
  });
});

describe('spans', () => {
  it('merges overlapping and touching spans and drops empty ones', () => {
    expect(
      mergeSpans([
        [10, 20],
        [0, 5],
        [5, 8],
        [15, 30],
        [40, 40],
      ]),
    ).toEqual([
      [0, 8],
      [10, 30],
    ]);
  });

  it('subtracts ranges, including ones that split a span or cover it fully', () => {
    expect(subtractSpans([[0, 100]], [[20, 30]])).toEqual([
      [0, 20],
      [30, 100],
    ]);
    expect(subtractSpans([[0, 100]], [[-5, 200]])).toEqual([]);
    expect(subtractSpans([[0, 100]], [[100, 200]])).toEqual([[0, 100]]);
    expect(
      subtractSpans(
        [
          [0, 10],
          [20, 30],
        ],
        [[5, 25]],
      ),
    ).toEqual([
      [0, 5],
      [25, 30],
    ]);
    expect(subtractSpans([[0, 10]], [])).toEqual([[0, 10]]);
  });

  it('takes the first part of a list of spans', () => {
    const { taken, rest } = takeFirstMs(
      [
        [0, 10],
        [20, 40],
      ],
      15,
    );
    expect(taken).toEqual([
      [0, 10],
      [20, 25],
    ]);
    expect(rest).toEqual([[25, 40]]);
  });

  it('splits at local midnight, one part per calendar day', () => {
    const parts = splitByLocalDate(at(23, 59, 30), at(0, 1, 0, 26));
    expect(parts).toEqual([
      ['2026-11-25', [at(23, 59, 30), at(0, 0, 0, 26)]],
      ['2026-11-26', [at(0, 0, 0, 26), at(0, 1, 0, 26)]],
    ]);
    expect(splitByLocalDate(at(1), at(1))).toEqual([]);
  });
});

describe('accumulating active time', () => {
  it('counts the time between interactions', () => {
    let s = initialState('chess', true, at(10));
    s = interact(s, at(10, 0, 20));
    s = interact(s, at(10, 0, 50));
    expect(seconds(settle(s, at(10, 0, 50)), 'chess')).toBe(50);
  });

  it('caps a long gap at the idle cutoff', () => {
    let s = initialState('chess', true, at(10));
    s = interact(s, at(10, 30)); // 30 minutes of nothing
    expect(seconds(s, 'chess')).toBe(IDLE_CUTOFF_MS / SEC);
  });

  it('settling never counts more than one cutoff after the last interaction', () => {
    let s = initialState('go', true, at(10));
    s = settle(s, at(14)); // app left open for four hours
    expect(seconds(s, 'go')).toBe(60);
    expect(seconds(settle(s, at(18)), 'go')).toBe(60);
  });

  it('periodic settling and a later interaction never count a moment twice', () => {
    let s = initialState('go', true, at(10));
    s = settle(s, at(10, 0, 15));
    s = settle(s, at(10, 0, 30));
    s = settle(s, at(10, 0, 45));
    s = interact(s, at(10, 5)); // idle for five minutes after the 60 s cutoff
    expect(seconds(s, 'go')).toBe(60);
  });

  it('counts nothing while hidden and restarts when visible again', () => {
    let s = initialState('java', true, at(9));
    s = setVisible(s, false, at(9, 0, 40)); // 40 s of reading
    expect(seconds(s, 'java')).toBe(40);
    s = settle(s, at(12)); // hidden for hours
    s = interact(s, at(12, 0, 5)); // events while hidden are ignored
    expect(seconds(s, 'java')).toBe(40);
    s = setVisible(s, true, at(12, 30));
    s = interact(s, at(12, 30, 20));
    expect(seconds(s, 'java')).toBe(60);
  });

  it('ignores a repeated visibility state', () => {
    const s = initialState('java', true, at(9));
    expect(setVisible(s, true, at(9, 5))).toBe(s);
  });

  it('starting hidden counts nothing until the app is shown', () => {
    let s = initialState('rubik', false, at(9));
    s = interact(s, at(9, 0, 30));
    s = settle(s, at(9, 5));
    expect(s.pending).toEqual({});
  });

  it('credits time outside the modules to no one', () => {
    let s = initialState(null, true, at(9));
    s = interact(s, at(9, 0, 30));
    s = settle(s, at(9, 1));
    expect(s.pending).toEqual({});
  });

  it('attributes each stretch to the module showing at the time', () => {
    let s = initialState('chess', true, at(9));
    s = interact(s, at(9, 0, 20));
    s = setModule(s, 'go', at(9, 0, 30));
    s = interact(s, at(9, 0, 30));
    s = interact(s, at(9, 0, 50));
    s = setModule(s, null, at(9, 0, 50));
    s = interact(s, at(9, 1, 10));
    expect(seconds(s, 'chess')).toBe(30);
    expect(seconds(s, 'go')).toBe(20);
  });

  it('a module change is credited to the module being left, not the new one', () => {
    let s = initialState('chess', true, at(9));
    s = setModule(s, 'caro', at(9, 0, 45));
    expect(seconds(s, 'chess')).toBe(45);
    expect(seconds(s, 'caro')).toBe(0);
    s = interact(s, at(9, 0, 55));
    expect(seconds(s, 'caro')).toBe(10);
  });

  it('changing to the same module changes nothing', () => {
    const s = initialState('chess', true, at(9));
    expect(setModule(s, 'chess', at(9, 1))).toBe(s);
  });

  it('keeps one merged run for continuous activity', () => {
    let s = initialState('tools', true, at(9));
    for (let i = 1; i <= 100; i += 1) s = interact(s, at(9, 0, i * 20));
    const entry = s.pending[pendingKey('tools', DATE)];
    expect(entry?.spans).toEqual([[at(9), at(9, 0, 2000)]]);
  });

  it('keeps separate runs when the learner paused', () => {
    let s = initialState('tools', true, at(9));
    s = interact(s, at(9, 0, 30));
    s = interact(s, at(9, 10)); // paused: 60 s credited, the rest is idle
    s = interact(s, at(9, 10, 30));
    expect(s.pending[pendingKey('tools', DATE)]?.spans).toEqual([
      [at(9), at(9, 1, 30)],
      [at(9, 10), at(9, 10, 30)],
    ]);
  });

  it('splits time that crosses midnight onto the date each part belongs to', () => {
    let s = initialState('english', true, at(23, 59, 30));
    s = interact(s, at(0, 0, 20, 26));
    expect(seconds(s, 'english', '2026-11-25')).toBe(30);
    expect(seconds(s, 'english', '2026-11-26')).toBe(20);
  });

  it('a clock that jumps backwards never re-counts time', () => {
    let s = initialState('chess', true, at(10));
    s = interact(s, at(10, 0, 30));
    s = interact(s, at(9)); // clock set back an hour
    s = interact(s, at(9, 0, 10));
    expect(seconds(s, 'chess')).toBe(30);
    expect(s.pending[pendingKey('chess', DATE)]?.spans).toEqual([[at(10), at(10, 0, 30)]]);
  });

  it('is pure: earlier states are never changed', () => {
    const before = initialState('chess', true, at(10));
    const snapshot = JSON.stringify(before);
    interact(before, at(10, 0, 30));
    setModule(before, 'go', at(10, 0, 30));
    expect(JSON.stringify(before)).toBe(snapshot);
  });
});

describe('pending bookkeeping', () => {
  const base = (): TrackerState => {
    let s = initialState('chess', true, at(10));
    s = interact(s, at(10, 0, 30));
    s = interact(s, at(10, 1));
    return s;
  };

  it('removes exactly the flushed spans and keeps time added meanwhile', () => {
    let s = base();
    const key = pendingKey('chess', DATE);
    const flushed = s.pending[key]!.spans;
    s = interact(s, at(10, 1, 30)); // the learner kept going while the flush ran
    s = removePending(s, key, flushed);
    expect(s.pending[key]?.spans).toEqual([[at(10, 1), at(10, 1, 30)]]);
  });

  it('drops the entry when nothing is left, and ignores unknown keys', () => {
    let s = base();
    const key = pendingKey('chess', DATE);
    s = removePending(s, key, s.pending[key]!.spans);
    expect(s.pending).toEqual({});
    expect(removePending(s, 'nope:2026-01-01', [[0, 5]])).toBe(s);
  });

  it('merges saved drafts with what is pending, without double counting', () => {
    const s = base();
    const key = pendingKey('chess', DATE);
    const saved = {
      moduleId: 'chess',
      date: DATE,
      spans: [
        [at(10), at(10, 0, 40)],
        [at(9), at(9, 0, 30)],
      ] as Span[],
    };
    const merged = mergePending(mergePending(s, [saved]), [saved]);
    expect(merged.pending[key]?.spans).toEqual([
      [at(9), at(9, 0, 30)],
      [at(10), at(10, 1)],
    ]);
  });
});

describe('planning an automatic session', () => {
  it('records the active seconds as the duration', () => {
    const { plan, remaining, consumed } = planAutoSession([[at(10), at(10, 30)]], [], 60);
    expect(plan).toMatchObject({ startedAt: at(10), durationSec: 30 * 60 });
    expect(plan!.endedAt - plan!.startedAt).toBe(30 * MIN);
    expect(remaining).toEqual([]);
    expect(consumed).toEqual([[at(10), at(10, 30)]]);
  });

  it('keeps less than a minute pending', () => {
    const { plan, remaining } = planAutoSession([[at(10), at(10, 0, 45)]], [], 60);
    expect(plan).toBeNull();
    expect(remaining).toEqual([[at(10), at(10, 0, 45)]]);
  });

  it('removes time a finished game already counted: 30 min active, 10 min game = 20 min', () => {
    const { plan, consumed } = planAutoSession(
      [[at(10), at(10, 30)]],
      [[at(10, 10), at(10, 20)]],
      60,
    );
    expect(plan!.durationSec).toBe(20 * 60);
    expect(plan!.spans).toEqual([
      [at(10), at(10, 10)],
      [at(10, 20), at(10, 30)],
    ]);
    expect(consumed).toEqual([[at(10), at(10, 30)]]); // the game's share is accounted for too
  });

  it('ignores covering ranges outside the tracked time', () => {
    const { plan } = planAutoSession([[at(10), at(10, 5)]], [[at(8), at(9)]], 60);
    expect(plan!.durationSec).toBe(300);
  });

  it('never goes below zero when the covering session is longer than the tracked time', () => {
    const { plan, remaining, consumed } = planAutoSession(
      [[at(10), at(10, 10)]],
      [[at(9), at(11)]],
      60,
    );
    expect(plan).toBeNull();
    expect(remaining).toEqual([]);
    expect(consumed).toEqual([[at(10), at(10, 10)]]);
  });

  it('keeps a small free remainder pending after covered time is removed', () => {
    const { plan, remaining, consumed } = planAutoSession(
      [[at(10), at(10, 10)]],
      [[at(10), at(10, 9, 30)]],
      60,
    );
    expect(plan).toBeNull();
    expect(remaining).toEqual([[at(10, 9, 30), at(10, 10)]]);
    expect(consumed).toEqual([[at(10), at(10, 9, 30)]]);
  });

  it('cuts a very long day into sessions below the engine limit', () => {
    const { plan, remaining } = planAutoSession([[at(0), at(23, 59)]], [], 60);
    expect(plan!.endedAt - plan!.startedAt).toBe(MAX_AUTO_SESSION_MS);
    expect(spanMs(remaining) + MAX_AUTO_SESSION_MS).toBe(at(23, 59) - at(0));
  });

  it('never lets a session end after local midnight', () => {
    const { plan } = planAutoSession([[at(23, 58), at(0, 0, 0, 26)]], [], 60);
    expect(plan!.durationSec).toBe(120);
    expect(plan!.endedAt).toBeLessThan(at(0, 0, 0, 26));
    expect(plan!.endedAt - plan!.startedAt).toBe(120 * SEC);
  });

  it('drops sub-second fractions', () => {
    const { plan } = planAutoSession([[at(10), at(10, 1) + 999]], [], 60);
    expect(plan!.durationSec).toBe(60);
    expect(plan!.endedAt - plan!.startedAt).toBe(60 * SEC);
  });
});

describe('automatic session ids', () => {
  it('are deterministic and recognisable', () => {
    const id = autoSessionId('chess', DATE, at(10));
    expect(id).toBe(autoSessionId('chess', DATE, at(10)));
    expect(isAutoSessionId(id)).toBe(true);
    expect(isAutoSessionId('lesson:git-1')).toBe(false);
    expect(autoSessionId('go', DATE, at(10))).not.toBe(id);
  });
});
