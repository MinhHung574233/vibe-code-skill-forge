import { OPENINGS } from './openings';
import { POSITIONS } from './positions';
import { PUZZLES, THEME_LABELS, type Puzzle, type PuzzleTheme } from './puzzles';

/**
 * Pure helpers behind the Puzzle themes list and the "Today's practice" card. Everything is derived
 * from the learner's own stored progress; nothing is invented and nothing needs a network.
 */

/* ---- puzzle themes ---- */

export interface ThemeStat {
  theme: PuzzleTheme;
  /** Puzzles that carry the theme. */
  total: number;
  /** Of those, solved at least once. */
  solved: number;
  /** Of those, tried without ever being solved. */
  failed: number;
}

const THEME_ORDER = Object.keys(THEME_LABELS) as PuzzleTheme[];

/** One entry per theme that at least one puzzle carries, in the order of `THEME_LABELS`. */
export function themeStats(
  puzzles: readonly Puzzle[],
  solvedIds: ReadonlySet<string>,
  attemptedIds: ReadonlySet<string> = new Set(),
): ThemeStat[] {
  return THEME_ORDER.flatMap((theme) => {
    const inTheme = puzzles.filter((p) => p.themes.includes(theme));
    if (inTheme.length === 0) return [];
    const solved = inTheme.filter((p) => solvedIds.has(p.id)).length;
    const failed = inTheme.filter((p) => attemptedIds.has(p.id) && !solvedIds.has(p.id)).length;
    return [{ theme, total: inTheme.length, solved, failed }];
  });
}

/**
 * The theme to practise next: the lowest share of its puzzles solved, among themes that still have
 * an unsolved puzzle. Ties go to the theme with more puzzles that were tried and not solved, then
 * to the larger theme, then to the order of the list. Null once every puzzle is solved.
 */
export function weakestTheme(stats: readonly ThemeStat[]): ThemeStat | null {
  const open = stats.filter((s) => s.solved < s.total);
  const ordered = [...open].sort(
    (a, b) => a.solved / a.total - b.solved / b.total || b.failed - a.failed || b.total - a.total,
  );
  return ordered[0] ?? null;
}

/** The puzzles that carry `theme` (all of them when it is null). */
export function puzzlesWithTheme(
  puzzles: readonly Puzzle[],
  theme: PuzzleTheme | null,
): readonly Puzzle[] {
  return theme === null ? puzzles : puzzles.filter((p) => p.themes.includes(theme));
}

export function isPuzzleTheme(value: string | null | undefined): value is PuzzleTheme {
  return typeof value === 'string' && Object.hasOwn(THEME_LABELS, value);
}

/* ---- today's practice ---- */

/** What the learner has done so far; times are epoch milliseconds, 0 = never. */
export interface PracticeData {
  completedOpenings: ReadonlySet<string>;
  completedPositions: ReadonlySet<string>;
  solvedPuzzleIds: ReadonlySet<string>;
  attemptedPuzzleIds: ReadonlySet<string>;
  lastOpeningAt: number;
  lastPositionAt: number;
  lastPuzzleAt: number;
  lastGameAt: number;
}

export type Suggestion =
  | { kind: 'position'; positionId: string; first: boolean }
  | { kind: 'opening'; openingId: string }
  | { kind: 'theme'; theme: PuzzleTheme; solved: number; total: number }
  | { kind: 'game' };

/**
 * ONE next thing to do. Each kind of practice (positions, openings, puzzles, a game with the
 * coach) that still has something left is a candidate, and the one practised longest ago wins;
 * never practised comes first, and ties follow the order positions, openings, puzzles, game. So a
 * beginner starts with a checkmate position, and the suggestion rotates as they do things.
 * A game with the coach is always possible, so there is always a suggestion.
 */
export function suggestPractice(data: PracticeData): Suggestion {
  const candidates: { at: number; order: number; suggestion: Suggestion }[] = [];

  const position = POSITIONS.find((p) => !data.completedPositions.has(p.id));
  if (position) {
    candidates.push({
      at: data.lastPositionAt,
      order: 0,
      suggestion: {
        kind: 'position',
        positionId: position.id,
        first: data.completedPositions.size === 0,
      },
    });
  }

  const opening = OPENINGS.find((o) => !data.completedOpenings.has(o.id));
  if (opening) {
    candidates.push({
      at: data.lastOpeningAt,
      order: 1,
      suggestion: { kind: 'opening', openingId: opening.id },
    });
  }

  const weakest = weakestTheme(themeStats(PUZZLES, data.solvedPuzzleIds, data.attemptedPuzzleIds));
  if (weakest) {
    candidates.push({
      at: data.lastPuzzleAt,
      order: 2,
      suggestion: {
        kind: 'theme',
        theme: weakest.theme,
        solved: weakest.solved,
        total: weakest.total,
      },
    });
  }

  candidates.push({ at: data.lastGameAt, order: 3, suggestion: { kind: 'game' } });

  candidates.sort((a, b) => a.at - b.at || a.order - b.order);
  const [best] = candidates;
  return (best as (typeof candidates)[number]).suggestion;
}
