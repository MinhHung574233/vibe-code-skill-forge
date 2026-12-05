/**
 * Automatic practice time (pure domain, no DOM, no storage).
 *
 * The app watches for the learner's interactions (touch, key, scroll, input) and for the screen
 * becoming visible or hidden. From that stream this module works out ACTIVE time, per module and
 * per local calendar day:
 *
 *  - After an interaction, time counts until the next interaction, but at most IDLE_CUTOFF_MS. A
 *    forgotten, open app therefore earns at most one minute per interaction.
 *  - A hidden tab or app counts nothing.
 *  - Time belongs to the module whose screen is showing when it is credited.
 *  - A span that crosses local midnight is split, each part on its own date.
 *
 * Active time is kept as SPANS (start/end instants), not bare seconds, so that time already
 * covered by a finished game, lesson or review (which record their own sessions) can be removed
 * exactly instead of being counted twice.
 */
import { toLocalDate, type LocalDate } from '../time/localDate';

/** Time after an interaction that still counts as practising. */
export const IDLE_CUTOFF_MS = 60_000;
/** After this long without any interaction, pending time is saved as a session. */
export const IDLE_FLUSH_MS = 5 * 60_000;

/** The modules whose screens are tracked (routes `/practice/<id>/...`). */
export const AUTO_TIME_MODULES = [
  'rubik',
  'english',
  'java',
  'tools',
  'caro',
  'chess',
  'go',
  'growth',
] as const;

/** `[start, end)` in epoch milliseconds. */
export type Span = readonly [number, number];

export interface PendingEntry {
  moduleId: string;
  date: LocalDate;
  /** Sorted, non-overlapping, non-touching. */
  spans: readonly Span[];
}

export interface TrackerState {
  /** The module whose screen is showing, or null (Home, Skills, Practice hub, ...). */
  moduleId: string | null;
  visible: boolean;
  /** Time of the last interaction; null while hidden. */
  anchor: number | null;
  /** Everything before this instant has already been credited (or deliberately ignored). */
  creditedUntil: number | null;
  /** Active time not yet saved as a session, by `moduleId:date`. */
  pending: Readonly<Record<string, PendingEntry>>;
}

export const pendingKey = (moduleId: string, date: LocalDate): string => `${moduleId}:${date}`;

/** The module a path belongs to (`/practice/chess/play` is `chess`), or null. */
export function moduleFromPath(pathname: string): string | null {
  const match = /^\/practice\/([^/?#]+)/.exec(pathname);
  const id = match?.[1];
  return id && (AUTO_TIME_MODULES as readonly string[]).includes(id) ? id : null;
}

// --- Spans ---------------------------------------------------------------------------------

export function spanMs(spans: readonly Span[]): number {
  let total = 0;
  for (const [s, e] of spans) total += e - s;
  return total;
}

/** Sorts and joins overlapping or touching spans, dropping empty ones. */
export function mergeSpans(spans: readonly Span[]): Span[] {
  const sorted = spans.filter(([s, e]) => e > s).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const out: Span[] = [];
  for (const [s, e] of sorted) {
    const last = out[out.length - 1];
    if (last && s <= last[1]) out[out.length - 1] = [last[0], Math.max(last[1], e)];
    else out.push([s, e]);
  }
  return out;
}

/** `spans` with every instant covered by `remove` taken out. */
export function subtractSpans(spans: readonly Span[], remove: readonly Span[]): Span[] {
  const cuts = mergeSpans(remove);
  const out: Span[] = [];
  for (const [s, e] of spans) {
    let cursor = s;
    for (const [cs, ce] of cuts) {
      if (ce <= cursor) continue;
      if (cs >= e) break;
      if (cs > cursor) out.push([cursor, cs]);
      cursor = Math.max(cursor, ce);
      if (cursor >= e) break;
    }
    if (cursor < e) out.push([cursor, e]);
  }
  return out;
}

/** The first `maxMs` of the spans, and what is left. */
export function takeFirstMs(
  spans: readonly Span[],
  maxMs: number,
): { taken: Span[]; rest: Span[] } {
  const taken: Span[] = [];
  const rest: Span[] = [];
  let budget = maxMs;
  for (const [s, e] of spans) {
    if (budget <= 0) rest.push([s, e]);
    else if (e - s <= budget) {
      taken.push([s, e]);
      budget -= e - s;
    } else {
      taken.push([s, s + budget]);
      rest.push([s + budget, e]);
      budget = 0;
    }
  }
  return { taken, rest };
}

/** The first local midnight strictly after `ms`. Calendar arithmetic, so DST days are safe. */
export function nextLocalMidnight(ms: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
}

/** Cuts a span at local midnights: one `[date, span]` per calendar day it touches. */
export function splitByLocalDate(start: number, end: number): [LocalDate, Span][] {
  const parts: [LocalDate, Span][] = [];
  let from = start;
  while (from < end) {
    const cut = Math.min(end, nextLocalMidnight(from));
    parts.push([toLocalDate(from), [from, cut]]);
    from = cut;
  }
  return parts;
}

// --- The accumulator -----------------------------------------------------------------------

export function initialState(moduleId: string | null, visible: boolean, now: number): TrackerState {
  return {
    moduleId,
    visible,
    anchor: visible ? now : null,
    creditedUntil: visible ? now : null,
    pending: {},
  };
}

function withSpan(
  pending: TrackerState['pending'],
  moduleId: string,
  from: number,
  to: number,
): TrackerState['pending'] {
  const next: Record<string, PendingEntry> = { ...pending };
  for (const [date, span] of splitByLocalDate(from, to)) {
    const key = pendingKey(moduleId, date);
    const existing = next[key];
    next[key] = {
      moduleId,
      date,
      spans: mergeSpans([...(existing?.spans ?? []), span]),
    };
  }
  return next;
}

/** Credits the time up to `now` (never beyond the idle cutoff after the last interaction). */
export function settle(state: TrackerState, now: number): TrackerState {
  if (!state.visible || state.anchor === null || state.creditedUntil === null) return state;
  const end = Math.min(now, state.anchor + IDLE_CUTOFF_MS);
  if (end <= state.creditedUntil) return state;
  return {
    ...state,
    creditedUntil: end,
    pending: state.moduleId
      ? withSpan(state.pending, state.moduleId, state.creditedUntil, end)
      : state.pending,
  };
}

/** The learner touched, typed, scrolled or otherwise used the screen. */
export function interact(state: TrackerState, now: number): TrackerState {
  if (!state.visible) return state;
  const settled = settle(state, now);
  // A clock that went backwards must not re-count time: never start before what is credited.
  const at = Math.max(now, settled.creditedUntil ?? now);
  return { ...settled, anchor: at, creditedUntil: at };
}

/** The tab or app became visible (counts as an interaction) or hidden (counts nothing). */
export function setVisible(state: TrackerState, visible: boolean, now: number): TrackerState {
  if (visible === state.visible) return state;
  if (!visible) {
    const settled = settle(state, now);
    return { ...settled, visible: false, anchor: null, creditedUntil: null };
  }
  return { ...state, visible: true, anchor: now, creditedUntil: now };
}

/** The screen changed. Time up to now is credited to the module being left. */
export function setModule(state: TrackerState, moduleId: string | null, now: number): TrackerState {
  if (moduleId === state.moduleId) return state;
  return { ...settle(state, now), moduleId };
}

/** Removes spans from one pending entry (what a flush has accounted for). */
export function removePending(
  state: TrackerState,
  key: string,
  remove: readonly Span[],
): TrackerState {
  const entry = state.pending[key];
  if (!entry) return state;
  const spans = subtractSpans(entry.spans, remove);
  const pending = { ...state.pending };
  if (spans.length === 0) delete pending[key];
  else pending[key] = { ...entry, spans };
  return { ...state, pending };
}

/** Adds saved entries (from a draft) to the pending time, merging with what is there. */
export function mergePending(state: TrackerState, entries: readonly PendingEntry[]): TrackerState {
  const pending: Record<string, PendingEntry> = { ...state.pending };
  for (const entry of entries) {
    const key = pendingKey(entry.moduleId, entry.date);
    pending[key] = {
      ...entry,
      spans: mergeSpans([...(pending[key]?.spans ?? []), ...entry.spans]),
    };
  }
  return { ...state, pending };
}

// --- Turning pending time into a session ---------------------------------------------------

/** One automatic session is at most this long (the engine allows 12 h). */
export const MAX_AUTO_SESSION_MS = 11 * 60 * 60_000;

export interface AutoSessionPlan {
  startedAt: number;
  endedAt: number;
  durationSec: number;
  /** The active spans this session accounts for. */
  spans: Span[];
}

/**
 * What to record for one pending entry, given the time ranges of sessions the module already
 * recorded itself (`covered`). Time inside those ranges is never counted again.
 *
 * `plan` is null when fewer than `minSec` seconds are left; `remaining` is then what stays
 * pending. Otherwise `remaining` is what is left after the plan (a very long day is cut in
 * several sessions) and `consumed` is everything the session or the covering sessions account
 * for, to be removed from the pending time once the session is saved.
 */
export function planAutoSession(
  spans: readonly Span[],
  covered: readonly Span[],
  minSec: number,
): { plan: AutoSessionPlan | null; remaining: Span[]; consumed: Span[] } {
  const free = subtractSpans(spans, covered);
  if (spanMs(free) < minSec * 1000) {
    return { plan: null, remaining: free, consumed: subtractSpans(spans, free) };
  }
  const { taken, rest } = takeFirstMs(free, MAX_AUTO_SESSION_MS);
  const first = taken[0];
  if (!first) return { plan: null, remaining: free, consumed: [] };
  const durationSec = Math.floor(spanMs(taken) / 1000);
  let startedAt = first[0];
  let endedAt = startedAt + durationSec * 1000;
  // The engine files a session under the date it ends: never let it slip past local midnight.
  const dayEnd = nextLocalMidnight(startedAt);
  if (endedAt >= dayEnd) {
    endedAt = dayEnd - 1000;
    startedAt = endedAt - durationSec * 1000;
  }
  return {
    plan: { startedAt, endedAt, durationSec, spans: taken },
    remaining: rest,
    consumed: subtractSpans(spans, rest),
  };
}

/** Deterministic id: the same tracked time can never be recorded twice. */
export const AUTO_SESSION_PREFIX = 'auto-';

export function autoSessionId(moduleId: string, date: LocalDate, startedAt: number): string {
  return `${AUTO_SESSION_PREFIX}${moduleId}-${date}-${startedAt}`;
}

export const isAutoSessionId = (id: string): boolean => id.startsWith(AUTO_SESSION_PREFIX);
