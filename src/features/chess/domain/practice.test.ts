import { describe, expect, it } from 'vitest';
import { OPENINGS } from './openings';
import {
  isPuzzleTheme,
  puzzlesWithTheme,
  suggestPractice,
  themeStats,
  weakestTheme,
  type PracticeData,
} from './practice';
import { POSITIONS } from './positions';
import { PUZZLES, THEME_LABELS, type PuzzleTheme } from './puzzles';

const none = new Set<string>();
const idsWith = (theme: PuzzleTheme) =>
  PUZZLES.filter((p) => p.themes.includes(theme)).map((p) => p.id);

describe('theme statistics', () => {
  it('lists every theme the puzzles carry once, with the right totals', () => {
    const stats = themeStats(PUZZLES, none);
    const carried = new Set(PUZZLES.flatMap((p) => p.themes));
    expect(stats.map((s) => s.theme).sort()).toEqual([...carried].sort());
    for (const s of stats) {
      expect(s.total, s.theme).toBe(idsWith(s.theme).length);
      expect(s.solved).toBe(0);
      expect(THEME_LABELS[s.theme]).toBeTruthy();
    }
    // a puzzle with two themes counts for both
    const backRankMate = PUZZLES.find((p) => p.id === 'm1-back-rank-rook');
    expect(backRankMate?.themes).toEqual(['mate-in-1', 'back-rank']);
  });

  it('counts solved and tried-but-unsolved puzzles per theme', () => {
    const forks = idsWith('fork');
    const solved = new Set(forks.slice(0, 2));
    const tried = new Set([...solved, forks[2] as string]);
    const fork = themeStats(PUZZLES, solved, tried).find((s) => s.theme === 'fork');
    expect(fork).toMatchObject({ total: forks.length, solved: 2, failed: 1 });
  });

  it('filters puzzles by theme', () => {
    expect(puzzlesWithTheme(PUZZLES, null)).toBe(PUZZLES);
    expect(puzzlesWithTheme(PUZZLES, 'pin').every((p) => p.themes.includes('pin'))).toBe(true);
    expect(puzzlesWithTheme(PUZZLES, 'pin').length).toBe(idsWith('pin').length);
  });

  it('recognises theme names from a link', () => {
    expect(isPuzzleTheme('fork')).toBe(true);
    expect(isPuzzleTheme('nonsense')).toBe(false);
    expect(isPuzzleTheme(null)).toBe(false);
    expect(isPuzzleTheme('toString')).toBe(false);
  });
});

describe('weakest theme', () => {
  it('is the theme with the lowest share solved', () => {
    const stats = [
      { theme: 'fork' as const, total: 4, solved: 3, failed: 0 },
      { theme: 'pin' as const, total: 4, solved: 1, failed: 0 },
      { theme: 'skewer' as const, total: 4, solved: 2, failed: 0 },
    ];
    expect(weakestTheme(stats)?.theme).toBe('pin');
  });

  it('breaks ties by failed attempts, then by size, then by list order', () => {
    const base = { solved: 0, failed: 0 };
    expect(
      weakestTheme([
        { theme: 'fork', total: 3, ...base },
        { theme: 'pin', total: 3, solved: 0, failed: 2 },
      ])?.theme,
    ).toBe('pin');
    expect(
      weakestTheme([
        { theme: 'fork', total: 3, ...base },
        { theme: 'pin', total: 5, ...base },
      ])?.theme,
    ).toBe('pin');
    expect(
      weakestTheme([
        { theme: 'fork', total: 3, ...base },
        { theme: 'pin', total: 3, ...base },
      ])?.theme,
    ).toBe('fork');
  });

  it('ignores finished themes, and is null when everything is solved', () => {
    expect(
      weakestTheme([
        { theme: 'fork', total: 2, solved: 2, failed: 0 },
        { theme: 'pin', total: 4, solved: 3, failed: 0 },
      ])?.theme,
    ).toBe('pin');
    const all = new Set(PUZZLES.map((p) => p.id));
    expect(weakestTheme(themeStats(PUZZLES, all))).toBeNull();
  });
});

const fresh = (): PracticeData => ({
  completedOpenings: new Set(),
  completedPositions: new Set(),
  solvedPuzzleIds: new Set(),
  attemptedPuzzleIds: new Set(),
  lastOpeningAt: 0,
  lastPositionAt: 0,
  lastPuzzleAt: 0,
  lastGameAt: 0,
});

describe("today's practice", () => {
  it('starts a beginner with the first training position', () => {
    expect(suggestPractice(fresh())).toEqual({
      kind: 'position',
      positionId: POSITIONS[0]?.id,
      first: true,
    });
  });

  it('then moves on to the kind of practice done longest ago', () => {
    const data = {
      ...fresh(),
      completedPositions: new Set([POSITIONS[0]?.id as string]),
      lastPositionAt: 5000,
    };
    expect(suggestPractice(data)).toEqual({ kind: 'opening', openingId: OPENINGS[0]?.id });

    const afterOpening = {
      ...data,
      completedOpenings: new Set([OPENINGS[0]?.id as string]),
      lastOpeningAt: 6000,
    };
    const next = suggestPractice(afterOpening);
    expect(next.kind).toBe('theme');

    const afterPuzzle = { ...afterOpening, lastPuzzleAt: 7000 };
    expect(suggestPractice(afterPuzzle)).toEqual({ kind: 'game' });

    // everything done once: the oldest one comes round again (the position, at 5000)
    expect(suggestPractice({ ...afterPuzzle, lastGameAt: 8000 })).toEqual({
      kind: 'position',
      positionId: POSITIONS[1]?.id,
      first: false,
    });
  });

  it('suggests the unfinished opening, the weakest theme and the next position by name', () => {
    const data: PracticeData = {
      ...fresh(),
      completedOpenings: new Set(OPENINGS.slice(0, 2).map((o) => o.id)),
      completedPositions: new Set(POSITIONS.slice(0, 3).map((p) => p.id)),
      solvedPuzzleIds: new Set(idsWith('mate-in-1')),
      lastPositionAt: 3,
      lastOpeningAt: 2,
      lastPuzzleAt: 1,
      lastGameAt: 4,
    };
    const suggestion = suggestPractice(data);
    expect(suggestion.kind).toBe('theme'); // practised longest ago
    if (suggestion.kind === 'theme') {
      expect(suggestion.theme).not.toBe('mate-in-1'); // already solved in full
      expect(suggestion.solved).toBeLessThan(suggestion.total);
    }
    expect(suggestPractice({ ...data, lastPuzzleAt: 99, lastOpeningAt: 1 })).toEqual({
      kind: 'opening',
      openingId: OPENINGS[2]?.id,
    });
  });

  it('falls back to a game when there is nothing else left', () => {
    const done: PracticeData = {
      ...fresh(),
      completedOpenings: new Set(OPENINGS.map((o) => o.id)),
      completedPositions: new Set(POSITIONS.map((p) => p.id)),
      solvedPuzzleIds: new Set(PUZZLES.map((p) => p.id)),
    };
    expect(suggestPractice(done)).toEqual({ kind: 'game' });
  });
});
