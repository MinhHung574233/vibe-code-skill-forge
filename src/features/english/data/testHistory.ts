/**
 * The last few English test results on this device. Like the practice records it lives in
 * localStorage on purpose: a convenience for seeing progress, not data worth a backup.
 */
const KEY = 'sf-english-test-history';
const KEEP = 12;

export interface TestResult {
  /** Local date, YYYY-MM-DD. */
  date: string;
  correct: number;
  total: number;
  level: string;
}

type Store = Pick<Storage, 'getItem' | 'setItem'>;

function defaultStore(): Store | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

const isResult = (value: unknown): value is TestResult => {
  if (typeof value !== 'object' || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.date === 'string' &&
    typeof r.level === 'string' &&
    typeof r.correct === 'number' &&
    typeof r.total === 'number' &&
    Number.isFinite(r.correct) &&
    Number.isFinite(r.total)
  );
};

/** Newest first. */
export function loadTestHistory(store: Store | null = defaultStore()): TestResult[] {
  try {
    const raw = store?.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isResult).slice(0, KEEP) : [];
  } catch {
    return [];
  }
}

export function saveTestResult(result: TestResult, store: Store | null = defaultStore()): void {
  try {
    store?.setItem(KEY, JSON.stringify([result, ...loadTestHistory(store)].slice(0, KEEP)));
  } catch {
    // Full or blocked storage: the result is simply not kept.
  }
}
