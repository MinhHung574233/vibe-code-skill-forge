import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FakeClock } from '@/core/time/clock';
import { SkillForgeDB } from '@/db/schema';
import { DexieTrainingEngine } from '@/features/training/data/trainingEngine';
import { cellIndex } from '../domain/board';
import { replay } from '../domain/game';
import type { CaroDraft } from '../domain/play';
import { computeStats, type FinishedGame } from '../domain/stats';
import { loadDraft, loadFinishedGames, saveDraft } from './caroRepository';
import { finishGame } from './finishGame';

const NAME = 'caro-assisted-test';
const i = (r: number, c: number) => cellIndex(15, r, c);
const WINNING_MOVES = [0, 1, 2, 3, 4].flatMap((c) => [i(7, c), i(8, c)]).slice(0, 9);

let db: SkillForgeDB;
let clock: FakeClock;

beforeEach(async () => {
  db = new SkillForgeDB(NAME);
  await db.open();
  clock = new FakeClock(new Date(2026, 10, 25, 18, 0, 0).getTime());
});

afterEach(async () => {
  db.close();
  await Dexie.delete(NAME);
});

const draft = (over: Partial<CaroDraft> = {}): CaroDraft => ({
  id: 'game-1',
  size: 15,
  rule: 'freestyle',
  obstacles: [],
  level: 'medium',
  humanStone: 1,
  startedAt: clock.now() - 600_000,
  moves: [],
  undos: 0,
  ...over,
});

const game = (id: string, outcome: FinishedGame['outcome'], at: number, assisted = false) =>
  ({
    id,
    level: 'hard',
    outcome,
    endedAt: at,
    size: 15,
    rule: 'freestyle',
    obstacles: 0,
    moves: 20,
    ...(assisted ? { assisted: true } : {}),
  }) satisfies FinishedGame;

describe('games played with Hint', () => {
  it('are left out of the record, the streaks and the tallies, and counted on their own', () => {
    const stats = computeStats([
      game('a', 'win', 1),
      game('b', 'win', 2, true),
      game('c', 'loss', 3, true),
      game('d', 'win', 4),
    ]);
    expect(stats.total).toEqual({ played: 2, won: 2, lost: 0, drawn: 0 });
    expect(stats.byLevel.hard.played).toBe(2);
    expect(stats.byVariant.classic.played).toBe(2);
    expect(stats.winRate).toBe(1);
    expect(stats.winStreak).toBe(2);
    expect(stats.assisted).toBe(2);
  });

  it('do not break a win streak either way', () => {
    const stats = computeStats([
      game('a', 'win', 1),
      game('b', 'loss', 2, true),
      game('c', 'win', 3),
    ]);
    expect(stats.winStreak).toBe(2);
  });

  it('count for nothing when every game used Hint', () => {
    const stats = computeStats([game('a', 'win', 1, true)]);
    expect(stats.total.played).toBe(0);
    expect(stats.winRate).toBeNull();
    expect(stats.assisted).toBe(1);
  });

  it('keep the flag in the saved game, so a resumed game is still flagged', async () => {
    await saveDraft(db, draft({ moves: [i(7, 7)], assisted: true }), clock.now());
    expect((await loadDraft(db))?.assisted).toBe(true);
    await saveDraft(db, draft({ moves: [i(7, 7)] }), clock.now());
    expect((await loadDraft(db))?.assisted).toBeUndefined();
  });

  it('are still recorded as normal games (session, XP) but flagged in the stored details', async () => {
    const d = draft({ assisted: true });
    const result = await finishGame(
      { db, engine: new DexieTrainingEngine(db, clock), clock },
      d,
      replay(15, WINNING_MOVES),
    );
    expect(result.ok).toBe(true);
    expect((await db.gameRecords.get('game-1'))?.details).toMatchObject({ assisted: true });
    expect(await db.sessions.count()).toBe(1);
    expect(await db.xpLedger.count()).toBe(1);
    const [stored] = await loadFinishedGames(db);
    expect(stored?.assisted).toBe(true);
  });

  it('leave no flag on a game played without Hint', async () => {
    await finishGame(
      { db, engine: new DexieTrainingEngine(db, clock), clock },
      draft(),
      replay(15, WINNING_MOVES),
    );
    expect((await db.gameRecords.get('game-1'))?.details).not.toHaveProperty('assisted');
    const [stored] = await loadFinishedGames(db);
    expect(stored?.assisted).toBeUndefined();
  });
});
