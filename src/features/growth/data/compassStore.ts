import {
  MAX_RATING,
  MIN_RATING,
  PREFERENCE_ITEMS,
  skillById,
  type Choice,
  type Preferences,
  type Ratings,
} from '../domain/compass';

/**
 * The career compass lives in localStorage on purpose: it is a private self-assessment, not
 * training progress, and the app must work without it. Everything here fails safely (blocked
 * storage, corrupt JSON, another version) and never throws.
 */
export const COMPASS_KEY = 'sf-growth-compass';
export const COMPASS_VERSION = 1;
export const MAX_SNAPSHOTS = 12;

export interface CompassSnapshot {
  /** Local calendar date, `YYYY-MM-DD`. */
  date: string;
  ratings: Record<string, number>;
  preferences: Record<string, Choice>;
  /** Readiness scores (0..100) as they were when taken, so history does not shift if weights do. */
  sa: number;
  em: number;
}

export interface CompassState {
  v: typeof COMPASS_VERSION;
  /** Oldest first, at most `MAX_SNAPSHOTS`. */
  snapshots: CompassSnapshot[];
}

export type CompassStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function defaultStore(): CompassStore | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export const emptyState = (): CompassState => ({ v: COMPASS_VERSION, snapshots: [] });

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isPercent = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;

/** A valid snapshot, or null. Unknown skill ids are dropped; bad values reject the snapshot. */
function parseSnapshot(value: unknown): CompassSnapshot | null {
  if (!isObject(value)) return null;
  const { date, ratings, preferences, sa, em } = value;
  if (typeof date !== 'string' || !DATE.test(date) || Number.isNaN(Date.parse(date))) return null;
  if (!isObject(ratings) || !isObject(preferences) || !isPercent(sa) || !isPercent(em)) return null;

  const cleanRatings: Record<string, number> = {};
  for (const [id, rating] of Object.entries(ratings)) {
    if (!skillById(id)) continue;
    if (
      !Number.isInteger(rating) ||
      (rating as number) < MIN_RATING ||
      (rating as number) > MAX_RATING
    ) {
      return null;
    }
    cleanRatings[id] = rating as number;
  }
  if (Object.keys(cleanRatings).length === 0) return null;

  const cleanPreferences: Record<string, Choice> = {};
  for (const item of PREFERENCE_ITEMS) {
    const choice = preferences[item.id];
    if (choice === undefined) continue;
    if (choice !== 'a' && choice !== 'b') return null;
    cleanPreferences[item.id] = choice;
  }
  return { date, ratings: cleanRatings, preferences: cleanPreferences, sa, em };
}

function normaliseSnapshots(snapshots: CompassSnapshot[]): CompassSnapshot[] {
  // One snapshot per day (the later one wins), oldest first, newest 12 kept.
  const byDate = new Map<string, CompassSnapshot>();
  for (const snapshot of snapshots) byDate.set(snapshot.date, snapshot);
  return [...byDate.values()].sort((x, y) => x.date.localeCompare(y.date)).slice(-MAX_SNAPSHOTS);
}

export function loadCompass(store: CompassStore | null = defaultStore()): CompassState {
  try {
    const raw = store?.getItem(COMPASS_KEY);
    if (!raw) return emptyState();
    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed) || parsed.v !== COMPASS_VERSION || !Array.isArray(parsed.snapshots)) {
      return emptyState();
    }
    const valid = parsed.snapshots
      .map(parseSnapshot)
      .filter((s): s is CompassSnapshot => s !== null);
    return { v: COMPASS_VERSION, snapshots: normaliseSnapshots(valid) };
  } catch {
    return emptyState();
  }
}

export interface SnapshotInput {
  ratings: Ratings;
  preferences: Preferences;
  sa: number;
  em: number;
  /** `YYYY-MM-DD`. */
  date: string;
}

/**
 * Adds a snapshot (replacing one from the same day) and keeps the newest 12. Returns the new
 * state even when the write fails, so the screen can still show the result it just computed.
 */
export function saveSnapshot(
  input: SnapshotInput,
  store: CompassStore | null = defaultStore(),
): CompassState {
  const snapshot = parseSnapshot({
    date: input.date,
    ratings: { ...input.ratings },
    preferences: { ...input.preferences },
    sa: input.sa,
    em: input.em,
  });
  const current = loadCompass(store);
  if (!snapshot) return current;
  const next: CompassState = {
    v: COMPASS_VERSION,
    snapshots: normaliseSnapshots([...current.snapshots, snapshot]),
  };
  try {
    store?.setItem(COMPASS_KEY, JSON.stringify(next));
  } catch {
    // storage full or blocked: the result is still shown, just not remembered
  }
  return next;
}

export function latestSnapshot(state: CompassState): CompassSnapshot | null {
  return state.snapshots[state.snapshots.length - 1] ?? null;
}

export function clearCompass(store: CompassStore | null = defaultStore()): void {
  try {
    store?.removeItem(COMPASS_KEY);
  } catch {
    // nothing to do
  }
}

/** Today's local date as `YYYY-MM-DD`. */
export function localDate(now: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
