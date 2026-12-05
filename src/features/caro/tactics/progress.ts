import { PUZZLES } from './puzzles';
import { TIERS, type Puzzle, type TierId } from './model';

/**
 * What the trainer remembers on this device (localStorage, no database, no XP): the puzzles solved
 * and the days the daily puzzle was solved. Every read and write is guarded because storage can
 * be blocked or full; the trainer then simply works without memory.
 */
export const TACTICS_STORAGE_KEY = 'sf-caro-tactics';

export interface TacticsProgress {
  readonly solved: readonly string[];
  /** Dates (YYYY-MM-DD) on which the daily puzzle was solved. */
  readonly daily: readonly string[];
}

export const EMPTY_TACTICS: TacticsProgress = { solved: [], daily: [] };

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

export function loadTactics(): TacticsProgress {
  try {
    const raw = localStorage.getItem(TACTICS_STORAGE_KEY);
    if (!raw) return EMPTY_TACTICS;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return EMPTY_TACTICS;
    const record = data as { solved?: unknown; daily?: unknown };
    return { solved: strings(record.solved), daily: strings(record.daily) };
  } catch {
    return EMPTY_TACTICS;
  }
}

export function saveTactics(progress: TacticsProgress): void {
  try {
    localStorage.setItem(TACTICS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private mode or a full disk: the trainer still works, it just forgets.
  }
}

export function withSolved(progress: TacticsProgress, id: string): TacticsProgress {
  return progress.solved.includes(id)
    ? progress
    : { ...progress, solved: [...progress.solved, id] };
}

export function withDaily(progress: TacticsProgress, date: string): TacticsProgress {
  return progress.daily.includes(date)
    ? progress
    : { ...progress, daily: [...progress.daily, date] };
}

export const puzzlesOf = (tier: TierId, bank: readonly Puzzle[] = PUZZLES): Puzzle[] =>
  bank.filter((puzzle) => puzzle.tier === tier);

export interface TierCount {
  readonly tier: TierId;
  readonly solved: number;
  readonly total: number;
}

/** Solved / total for each tier that has puzzles. Ids that no longer exist are ignored. */
export function tierCounts(
  progress: TacticsProgress,
  bank: readonly Puzzle[] = PUZZLES,
): TierCount[] {
  const solved = new Set(progress.solved);
  return TIERS.map((tier) => {
    const list = puzzlesOf(tier, bank);
    return { tier, solved: list.filter((p) => solved.has(p.id)).length, total: list.length };
  }).filter((count) => count.total > 0);
}

/** The puzzle after `currentId` in the list: the next one not solved yet, else just the next one. */
export function nextPuzzle(
  list: readonly Puzzle[],
  currentId: string | null,
  solved: ReadonlySet<string>,
): Puzzle | null {
  if (list.length === 0) return null;
  const at = currentId === null ? -1 : list.findIndex((p) => p.id === currentId);
  const ordered = [...list.slice(at + 1), ...list.slice(0, at + 1)];
  return ordered.find((p) => !solved.has(p.id) && p.id !== currentId) ?? ordered[0] ?? null;
}

/** FNV-1a: a small stable hash, so the same date gives the same puzzle on every device. */
function hashOf(text: string): number {
  let hash = 0x811c9dc5;
  for (const ch of text) {
    hash ^= ch.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

/** The daily puzzle for a date (YYYY-MM-DD): deterministic, spread over the whole bank. */
export function dailyPuzzle(date: string, bank: readonly Puzzle[] = PUZZLES): Puzzle | null {
  if (bank.length === 0) return null;
  return bank[hashOf(`caro-daily:${date}`) % bank.length] ?? null;
}
