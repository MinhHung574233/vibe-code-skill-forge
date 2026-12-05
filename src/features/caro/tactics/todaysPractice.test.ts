import { afterEach, describe, expect, it } from 'vitest';
import { CHAPTERS } from '../handbook/content';
import type { HandbookProgress } from '../handbook/progress';
import {
  TACTICS_STORAGE_KEY,
  loadTactics,
  nextPuzzle,
  puzzlesOf,
  saveTactics,
  tierCounts,
  withDaily,
  withSolved,
} from './progress';
import { PUZZLES } from './puzzles';
import { todaysPractice } from './todaysPractice';

afterEach(() => window.localStorage.clear());

const allSolved = (tiers: readonly string[]) =>
  PUZZLES.filter((p) => tiers.includes(p.tier)).map((p) => p.id);
const everyChapter = CHAPTERS.map((c) => c.id);
const read = (opened: readonly string[]): HandbookProgress => ({
  lastChapter: null,
  solved: [],
  opened,
});
const wins = (easy: number, medium: number, hard: number) => ({
  byLevel: {
    easy: { played: easy, won: easy, lost: 0, drawn: 0 },
    medium: { played: medium, won: medium, lost: 0, drawn: 0 },
    hard: { played: hard, won: hard, lost: 0, drawn: 0 },
  },
});

describe("Today's practice", () => {
  it('starts a new player with the first chapter', () => {
    expect(todaysPractice({ tactics: { solved: [], daily: [] }, handbook: read([]) })).toEqual({
      kind: 'chapter',
      chapter: 'basics',
    });
  });

  it('then the easy tactics, with how far they are', () => {
    const next = todaysPractice({
      tactics: { solved: allSolved(['easy']).slice(0, 3), daily: [] },
      handbook: read(['basics']),
    });
    expect(next).toMatchObject({ kind: 'tactics', tier: 'easy', solved: 3 });
  });

  it('then a chapter not opened yet, then the next tactics level', () => {
    const tactics = { solved: allSolved(['easy']), daily: [] };
    expect(todaysPractice({ tactics, handbook: read(['basics']) })).toEqual({
      kind: 'chapter',
      chapter: CHAPTERS[1]!.id,
    });
    expect(todaysPractice({ tactics, handbook: read(everyChapter) })).toMatchObject({
      kind: 'tactics',
      tier: 'medium',
    });
  });

  it('counts the last chapter as opened (older saved progress has no list)', () => {
    const handbook: HandbookProgress = { lastChapter: 'basics', solved: [] };
    expect(todaysPractice({ tactics: { solved: [], daily: [] }, handbook }).kind).toBe('tactics');
  });

  it('suggests a game once everything is done: the first level not won yet', () => {
    const tactics = { solved: PUZZLES.map((p) => p.id), daily: [] };
    const handbook = read(everyChapter);
    expect(todaysPractice({ tactics, handbook })).toEqual({ kind: 'game', level: 'easy' });
    expect(todaysPractice({ tactics, handbook, stats: wins(2, 0, 0) })).toEqual({
      kind: 'game',
      level: 'medium',
    });
    expect(todaysPractice({ tactics, handbook, stats: wins(2, 1, 1) })).toEqual({
      kind: 'game',
      level: 'hard',
    });
  });
});

describe('tactics progress', () => {
  it('is remembered in localStorage under sf-caro-tactics, per puzzle id', () => {
    const first = PUZZLES[0]!.id;
    saveTactics(withDaily(withSolved({ solved: [], daily: [] }, first), '2026-11-28'));
    expect(JSON.parse(window.localStorage.getItem(TACTICS_STORAGE_KEY) ?? '{}')).toEqual({
      solved: [first],
      daily: ['2026-11-28'],
    });
    expect(loadTactics()).toEqual({ solved: [first], daily: ['2026-11-28'] });
    // solving twice does not duplicate
    expect(withSolved(loadTactics(), first).solved).toEqual([first]);
  });

  it('copes with broken or blocked storage', () => {
    window.localStorage.setItem(TACTICS_STORAGE_KEY, '{nope');
    expect(loadTactics()).toEqual({ solved: [], daily: [] });
    window.localStorage.setItem(
      TACTICS_STORAGE_KEY,
      JSON.stringify({ solved: 4, daily: ['x', 5] }),
    );
    expect(loadTactics()).toEqual({ solved: [], daily: ['x'] });
  });

  it('counts solved per tier and ignores ids that no longer exist', () => {
    const easy = puzzlesOf('easy');
    const counts = tierCounts({ solved: [easy[0]!.id, easy[1]!.id, 'gone-01'], daily: [] });
    expect(counts.find((c) => c.tier === 'easy')).toEqual({
      tier: 'easy',
      solved: 2,
      total: easy.length,
    });
    expect(counts.find((c) => c.tier === 'hard')?.solved).toBe(0);
  });

  it('goes to the next puzzle not solved yet, wrapping round', () => {
    const list = puzzlesOf('easy').slice(0, 4);
    const solved = new Set([list[1]!.id, list[2]!.id]);
    expect(nextPuzzle(list, list[0]!.id, solved)?.id).toBe(list[3]!.id);
    expect(nextPuzzle(list, list[3]!.id, solved)?.id).toBe(list[0]!.id);
    expect(nextPuzzle(list, null, solved)?.id).toBe(list[0]!.id);
    expect(nextPuzzle(list, list[0]!.id, new Set(list.map((p) => p.id)))?.id).toBe(list[1]!.id);
    expect(nextPuzzle([], null, solved)).toBeNull();
  });
});
