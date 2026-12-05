/**
 * A tiny per-device record of best scores and streaks for each practice mode. It lives in
 * localStorage on purpose: it is a convenience, not progress, and the app works without it.
 */
const KEY = 'sf-english-practice';

export interface ModeRecord {
  /** Best run: right answers out of `bestTotal`. */
  bestCorrect: number;
  bestTotal: number;
  /** Most right answers in a row in any one run. */
  bestStreak: number;
  plays: number;
}

/** Keyed by practice mode or exercise kind ("cloze", "grammar", "reading", "test", ...). */
export type PracticeRecords = Partial<Record<string, ModeRecord>>;

type Store = Pick<Storage, 'getItem' | 'setItem'>;

function defaultStore(): Store | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

const isRecord = (value: unknown): value is ModeRecord => {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Record<string, unknown>;
  return ['bestCorrect', 'bestTotal', 'bestStreak', 'plays'].every(
    (k) => typeof r[k] === 'number' && Number.isFinite(r[k]),
  );
};

export function loadRecords(store: Store | null = defaultStore()): PracticeRecords {
  try {
    const raw = store?.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return {};
    const out: PracticeRecords = {};
    for (const [mode, value] of Object.entries(parsed)) {
      if (isRecord(value)) out[mode] = value;
    }
    return out;
  } catch {
    return {};
  }
}

const ratio = (r: Pick<ModeRecord, 'bestCorrect' | 'bestTotal'>) =>
  r.bestTotal === 0 ? 0 : r.bestCorrect / r.bestTotal;

export interface RecordOutcome {
  record: ModeRecord;
  /** True when this run beat the previous best score. */
  newBest: boolean;
}

/** Folds one finished run into the stored record. Never throws. */
export function recordRun(
  mode: string,
  run: { correct: number; total: number; streak: number },
  store: Store | null = defaultStore(),
): RecordOutcome {
  const records = loadRecords(store);
  const previous = records[mode];
  const candidate = { bestCorrect: run.correct, bestTotal: run.total };
  const newBest =
    run.total > 0 &&
    (!previous ||
      ratio(candidate) > ratio(previous) ||
      (ratio(candidate) === ratio(previous) && run.total > previous.bestTotal));
  const record: ModeRecord = {
    bestCorrect: newBest ? run.correct : (previous?.bestCorrect ?? 0),
    bestTotal: newBest ? run.total : (previous?.bestTotal ?? 0),
    bestStreak: Math.max(previous?.bestStreak ?? 0, run.streak),
    plays: (previous?.plays ?? 0) + 1,
  };
  try {
    store?.setItem(KEY, JSON.stringify({ ...records, [mode]: record }));
  } catch {
    // Full or blocked storage: the record is simply not kept.
  }
  return { record, newBest: newBest && previous !== undefined };
}
