import type { CaptureSize, CaptureTarget } from '../domain/captureGo';
import { captureKey, type CaptureRecord } from '../domain/practicePlan';

/**
 * What the Go practice modes remember on this device: lesson steps done, Capture Go results and
 * Count-the-score answers. It is a convenience kept in localStorage (no database, no XP, no timer:
 * the app counts practice time by itself), and every read and write is guarded because storage can
 * be blocked or full.
 */

export const LEARN_KEY = 'sf-go-learn';
export const CAPTURE_KEY = 'sf-go-capture';
export const COUNT_KEY = 'sf-go-count';

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or a full disk: practice still works, it just forgets.
  }
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const strings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];

const count = (v: unknown): number =>
  typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;

// --- Learn to play -----------------------------------------------------------------------------

export function loadLearnDone(): Set<string> {
  const data = read(LEARN_KEY);
  return new Set(isRecord(data) ? strings(data.done) : []);
}

export function markLearnDone(id: string): void {
  const done = loadLearnDone();
  if (done.has(id)) return;
  done.add(id);
  write(LEARN_KEY, { done: [...done] });
}

// --- Capture Go --------------------------------------------------------------------------------

export function loadCaptureRecord(): CaptureRecord {
  const data = read(CAPTURE_KEY);
  const out: Record<string, { won: number; lost: number }> = {};
  if (!isRecord(data)) return out;
  for (const [key, value] of Object.entries(data)) {
    if (isRecord(value)) out[key] = { won: count(value.won), lost: count(value.lost) };
  }
  return out;
}

/** Counts one finished game. The learner's win or loss is all that is kept: no rating. */
export function recordCaptureGame(size: CaptureSize, target: CaptureTarget, won: boolean): void {
  const record = { ...loadCaptureRecord() };
  const key = captureKey(size, target);
  const before = record[key] ?? { won: 0, lost: 0 };
  record[key] = won ? { ...before, won: before.won + 1 } : { ...before, lost: before.lost + 1 };
  write(CAPTURE_KEY, record);
}

// --- Count the score ---------------------------------------------------------------------------

export interface CountProgress {
  /** Position ids answered right at least once. */
  solved: string[];
  right: number;
  wrong: number;
}

export function loadCountProgress(): CountProgress {
  const data = read(COUNT_KEY);
  if (!isRecord(data)) return { solved: [], right: 0, wrong: 0 };
  return { solved: strings(data.solved), right: count(data.right), wrong: count(data.wrong) };
}

export function recordCountAnswer(id: string, correct: boolean): void {
  const progress = loadCountProgress();
  const solved =
    correct && !progress.solved.includes(id) ? [...progress.solved, id] : progress.solved;
  write(COUNT_KEY, {
    solved,
    right: progress.right + (correct ? 1 : 0),
    wrong: progress.wrong + (correct ? 0 : 1),
  });
}
