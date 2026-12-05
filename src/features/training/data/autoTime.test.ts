import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FakeClock } from '@/core/time/clock';
import { isAutoSessionId, type PendingEntry } from '@/core/training/activeTime';
import { SkillForgeDB } from '@/db/schema';
import { buildOverview, buildProgress } from '../domain/overview';
import type { RecordSessionInput } from '../domain/session';
import {
  autoDraftKey,
  clearAutoDrafts,
  flushEntry,
  loadAutoDrafts,
  reconcileAutoSessions,
  saveAutoDrafts,
} from './autoTime';
import { AutoTimeTracker } from './autoTimeTracker';
import { loadTrainingData } from './trainingQueries';
import { DexieTrainingEngine } from './trainingEngine';

const NAME = 'auto-time-test';
const SEC = 1000;
const MIN = 60_000;
const at = (h: number, m = 0, s = 0, date = 25) => new Date(2026, 10, date, h, m, s).getTime();

let db: SkillForgeDB;
let clock: FakeClock;
let engine: DexieTrainingEngine;
let tracker: AutoTimeTracker;

const newTracker = () => new AutoTimeTracker({ db, engine, clock });

beforeEach(async () => {
  db = new SkillForgeDB(NAME);
  await db.open();
  clock = new FakeClock(at(10));
  engine = new DexieTrainingEngine(db, clock);
  tracker = newTracker();
});

afterEach(async () => {
  db.close();
  await Dexie.delete(NAME);
});

/** The learner keeps using the app: one interaction every 20 s for `minutes`. */
function activeFor(minutes: number, who: AutoTimeTracker = tracker) {
  for (let i = 0; i < (minutes * 60) / 20; i += 1) {
    clock.advance(20 * SEC);
    who.interaction();
  }
}

/** One interaction after `seconds` of use (at most a minute, so all of it counts). */
function touch(seconds: number, who: AutoTimeTracker = tracker) {
  clock.advance(seconds * SEC);
  who.interaction();
}

const autoSessions = async () => (await db.sessions.toArray()).filter((s) => isAutoSessionId(s.id));
const totalSec = async () =>
  (await db.dailySummary.toArray()).reduce((n, d) => n + d.durationSec, 0);

async function addSkill(moduleId: string, id = `skill-${moduleId}`) {
  await db.skills.put({
    id,
    name: moduleId,
    category: 'games',
    moduleId,
    priority: 2,
    isArchived: 0,
    createdAt: 1,
    updatedAt: 1,
  });
  return id;
}

async function recordModuleSession(over: Partial<RecordSessionInput> & { id: string }) {
  const result = await engine.recordSession({
    moduleId: 'chess',
    activityType: 'game_session',
    source: 'timer',
    startedAt: at(10, 10),
    endedAt: at(10, 20),
    ...over,
  });
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
}

describe('automatic sessions in the training engine', () => {
  it('saves active time as an ordinary session of the module and its skill', async () => {
    const skillId = await addSkill('chess');
    await tracker.start('chess', true);
    activeFor(5);
    tracker.route(null);
    await tracker.idle();

    const [session] = await autoSessions();
    expect(session).toMatchObject({
      moduleId: 'chess',
      activityType: 'practice_session',
      source: 'timer',
      skillId,
      durationSec: 300,
      localDate: '2026-11-25',
    });
    expect(session!.id).toMatch(/^auto-chess-2026-11-25-\d+$/);
    expect(session!.endedAt - session!.startedAt).toBe(300 * SEC);
    expect(await db.completions.get(`session:${session!.id}`)).toBeDefined();
    expect(tracker.pendingSeconds()).toEqual({});
  });

  it('records no skill when the module has none (still counts for time)', async () => {
    await tracker.start('go', true);
    activeFor(2);
    tracker.route(null);
    await tracker.idle();
    const [session] = await autoSessions();
    expect(session?.skillId).toBeUndefined();
    expect(session?.durationSec).toBe(120);
  });

  it('keeps less than a minute pending instead of recording it', async () => {
    await tracker.start('chess', true);
    touch(45);
    tracker.route(null);
    await tracker.idle();
    expect(await autoSessions()).toHaveLength(0);
    expect(tracker.pendingSeconds()).toEqual({ 'chess:2026-11-25': 45 });
    // ... and a later visit adds to it.
    tracker.route('chess');
    touch(30);
    tracker.route(null);
    await tracker.idle();
    expect((await autoSessions())[0]?.durationSec).toBe(75);
  });

  it('saves time when leaving a module, but not while the learner is still in it', async () => {
    await tracker.start('chess', true);
    activeFor(10);
    await tracker.tick();
    expect(await autoSessions()).toHaveLength(0);
    tracker.route('go');
    await tracker.idle();
    expect(await autoSessions()).toHaveLength(1);
    activeFor(3);
    tracker.route(null);
    await tracker.idle();
    const sessions = await autoSessions();
    expect(sessions.map((s) => [s.moduleId, s.durationSec]).sort()).toEqual([
      ['chess', 600],
      ['go', 180],
    ]);
  });

  it('saves everything after five idle minutes, once', async () => {
    await tracker.start('java', true);
    activeFor(4);
    clock.advance(4 * MIN + 59 * SEC);
    await tracker.tick();
    expect(await autoSessions()).toHaveLength(0);
    clock.advance(2 * SEC);
    await tracker.tick();
    // four active minutes plus the one-minute tail after the last interaction
    expect((await autoSessions())[0]?.durationSec).toBe(5 * 60);
    clock.advance(30 * MIN);
    await tracker.tick();
    await tracker.tick();
    expect(await autoSessions()).toHaveLength(1);
  });

  it('counts nothing for a hidden app or an app left open', async () => {
    await tracker.start('rubik', true);
    activeFor(2);
    tracker.visibility(false);
    clock.advance(3 * 60 * MIN); // three hours in the background
    tracker.visibility(true);
    await tracker.idle();
    expect(await autoSessions()).toHaveLength(1); // saved: away for more than five minutes
    expect((await autoSessions())[0]?.durationSec).toBe(120);

    // Then the phone sits on the desk with the app open for a whole day.
    clock.advance(24 * 60 * MIN);
    await tracker.tick();
    await tracker.flushAll();
    expect(await autoSessions()).toHaveLength(2);
    expect((await autoSessions()).reduce((n, s) => n + s.durationSec, 0)).toBe(120 + 60);
  });

  it('puts time on both days when it crosses midnight', async () => {
    clock = new FakeClock(at(23, 58));
    engine = new DexieTrainingEngine(db, clock);
    tracker = newTracker();
    await tracker.start('english', true);
    activeFor(4);
    tracker.route(null);
    await tracker.idle();
    const byDate = Object.fromEntries(
      (await autoSessions()).map((s) => [s.localDate, s.durationSec]),
    );
    expect(byDate).toEqual({ '2026-11-25': 120, '2026-11-26': 120 });
    const days = await db.dailySummary.toArray();
    expect(days.map((d) => [d.localDate, d.durationSec]).sort()).toEqual([
      ['2026-11-25', 120],
      ['2026-11-26', 120],
    ]);
  });

  it('saves leftovers of earlier days on start and drops short ones of a finished day', async () => {
    await saveAutoDrafts(
      db,
      {
        'chess:2026-11-24': {
          moduleId: 'chess',
          date: '2026-11-24',
          spans: [[at(20, 0, 0, 24), at(20, 3, 0, 24)]],
        },
        'go:2026-11-24': {
          moduleId: 'go',
          date: '2026-11-24',
          spans: [[at(21, 0, 0, 24), at(21, 0, 40, 24)]],
        },
      },
      clock.now(),
    );
    await tracker.start(null, true);
    await tracker.idle();
    const sessions = await autoSessions();
    expect(sessions.map((s) => [s.moduleId, s.localDate, s.durationSec])).toEqual([
      ['chess', '2026-11-24', 180],
    ]);
    expect(await loadAutoDrafts(db)).toEqual([]);
  });

  it('turning tracking off discards pending time and records nothing', async () => {
    await tracker.start('chess', true);
    touch(45);
    await tracker.tick();
    expect((await loadAutoDrafts(db)).length).toBe(1);
    await tracker.discard();
    tracker.interaction();
    tracker.route(null);
    await tracker.idle();
    expect(await loadAutoDrafts(db)).toEqual([]);
    expect(await db.sessions.count()).toBe(0);
  });

  it('automatic sessions can be deleted like any practice session', async () => {
    await tracker.start('chess', true);
    activeFor(3);
    tracker.route(null);
    await tracker.idle();
    const [session] = await autoSessions();
    expect((await engine.deleteSession(session!.id)).ok).toBe(true);
    expect(await totalSec()).toBe(0);
  });
});

describe('a reload in the middle of a session', () => {
  it('restores the pending seconds and keeps counting', async () => {
    await tracker.start('chess', true);
    touch(30);
    await tracker.tick();
    expect(await db.drafts.get(autoDraftKey('chess', '2026-11-25'))).toBeDefined();
    await tracker.stop(); // the page is gone

    clock.advance(5 * SEC);
    const reloaded = newTracker();
    await reloaded.start('chess', true);
    await reloaded.idle();
    expect(reloaded.pendingSeconds()).toEqual({ 'chess:2026-11-25': 30 });
    expect(await autoSessions()).toHaveLength(0); // under a minute: stays pending
    touch(30, reloaded);
    reloaded.route(null);
    await reloaded.idle();
    expect((await autoSessions())[0]?.durationSec).toBe(60);
  });

  it('time restored after a crash is saved once, even if the draft survives the save', async () => {
    await tracker.start('chess', true);
    activeFor(3);
    await tracker.tick();
    const entry = (await loadAutoDrafts(db))[0] as PendingEntry;

    // Flush it twice: a crash between saving the session and clearing the draft.
    const deps = { db, engine };
    expect((await flushEntry(deps, entry)).kind).toBe('recorded');
    expect((await flushEntry(deps, entry)).kind).toBe('recorded');
    expect(await autoSessions()).toHaveLength(1);
    expect(await totalSec()).toBe(180);

    // The restart finds the same draft and saves it again: still one session.
    const restarted = newTracker();
    await restarted.start(null, true);
    await restarted.idle();
    expect(await autoSessions()).toHaveLength(1);
    expect(await totalSec()).toBe(180);
    expect(await loadAutoDrafts(db)).toEqual([]);
  });
});

describe('no double counting with sessions the modules record themselves', () => {
  it('30 minutes active with a 10 minute game inside is 30 minutes in total (game first)', async () => {
    await addSkill('chess');
    await tracker.start('chess', true);
    activeFor(30);
    await recordModuleSession({ id: 'game-1' }); // 10:10 to 10:20, recorded when the game ended
    tracker.route(null);
    await tracker.idle();

    const autos = await autoSessions();
    expect(autos).toHaveLength(1);
    expect(autos[0]?.durationSec).toBe(20 * 60);
    expect(await totalSec()).toBe(30 * 60);

    const data = await loadTrainingData(db, clock.now());
    const overview = buildOverview(data, {
      now: clock.now(),
      streakRule: 'any_session',
      dailyGoalMinutes: 20,
    });
    expect(overview.todayMinutes).toBe(30);
    expect(overview.goalFraction).toBe(1);
    expect(buildProgress(data, clock.now(), 7).stats.totalMinutes).toBe(30);
  });

  it('is the same when the game is only saved after the time was flushed', async () => {
    await tracker.start('chess', true);
    activeFor(30);
    tracker.route(null); // leaves the module mid-game: all 30 minutes are saved
    await tracker.idle();
    expect(await totalSec()).toBe(30 * 60);

    await recordModuleSession({ id: 'game-1' }); // the game finishes later (resumed draft)
    expect(await totalSec()).toBe(40 * 60); // double counted until reconciled ...
    await tracker.flushAll(); // ... which every flush (and every app start) does
    expect(await totalSec()).toBe(30 * 60);
    const autos = await autoSessions();
    expect(autos).toHaveLength(1);
    expect(autos[0]?.durationSec).toBe(20 * 60);
    expect(autos[0]?.id).toContain('~1200');

    // Running it again changes nothing.
    expect(await reconcileAutoSessions({ db, engine }, clock.now())).toBe(0);
    await tracker.flushAll();
    expect(await totalSec()).toBe(30 * 60);
    expect(await autoSessions()).toHaveLength(1);
  });

  it('a covered stretch longer than the tracked time leaves nothing, never a negative', async () => {
    await tracker.start('chess', true);
    activeFor(5);
    await recordModuleSession({ id: 'long-game', startedAt: at(9), endedAt: at(10, 5) });
    tracker.route(null);
    await tracker.idle();
    expect(await autoSessions()).toHaveLength(0);
    expect(await totalSec()).toBe(65 * 60);
    expect(tracker.pendingSeconds()).toEqual({});
  });

  it('removes an automatic session that a later module session covers completely', async () => {
    await tracker.start('chess', true);
    activeFor(5);
    tracker.route(null);
    await tracker.idle();
    await recordModuleSession({ id: 'g', startedAt: at(10, 0), endedAt: at(10, 6) });
    await tracker.flushAll();
    expect(await autoSessions()).toHaveLength(0);
    expect(await totalSec()).toBe(6 * 60);
  });

  it('only subtracts sessions of the same module', async () => {
    await tracker.start('chess', true);
    activeFor(10);
    await recordModuleSession({
      id: 'go-game',
      moduleId: 'go',
      startedAt: at(10, 2),
      endedAt: at(10, 8),
    });
    await recordModuleSession({
      id: 'lesson',
      moduleId: 'tools',
      activityType: 'tools_lesson',
      startedAt: at(10, 2),
      endedAt: at(10, 8),
    });
    tracker.route(null);
    await tracker.idle();
    expect((await autoSessions())[0]?.durationSec).toBe(10 * 60);
  });

  it('handles a lesson and a flashcard review inside one visit', async () => {
    await tracker.start('english', true);
    activeFor(20);
    await recordModuleSession({
      id: 'review-1',
      moduleId: 'english',
      activityType: 'vocab_session',
      startedAt: at(10, 0),
      endedAt: at(10, 8),
    });
    await recordModuleSession({
      id: 'review-2',
      moduleId: 'english',
      activityType: 'vocab_session',
      startedAt: at(10, 12),
      endedAt: at(10, 15),
    });
    tracker.route(null);
    await tracker.idle();
    expect((await autoSessions())[0]?.durationSec).toBe(9 * 60); // 20 - 8 - 3
    expect(await totalSec()).toBe(20 * 60);
  });
});

describe('what automatic time feeds', () => {
  it('counts for minutes, streak, goals and the skill, but earns no XP', async () => {
    const skillId = await addSkill('rubik');
    await tracker.start('rubik', true);
    activeFor(25);
    tracker.route(null);
    await tracker.idle();

    const data = await loadTrainingData(db, clock.now());
    const overview = buildOverview(data, {
      now: clock.now(),
      streakRule: 'goal_met',
      dailyGoalMinutes: 20,
    });
    expect(overview.todayMinutes).toBe(25);
    expect(overview.goalFraction).toBe(1);
    expect(overview.streak).toMatchObject({ current: 1, activeToday: true });
    expect(overview.minutesBySkillThisWeek.get(skillId)).toBe(25);
    expect(data.totalXp).toBe(0);
    expect(await db.xpLedger.count()).toBe(0);
    expect((await db.sessions.toArray())[0]).toMatchObject({ activityType: 'practice_session' });
  });

  it('leaving the app open or tapping now and then cannot farm XP', async () => {
    await tracker.start('chess', true);
    for (let hour = 0; hour < 8; hour += 1) {
      activeFor(10); // ten active minutes every hour, the rest idle
      clock.advance(50 * MIN);
      await tracker.tick();
    }
    await tracker.flushAll();
    expect((await autoSessions()).length).toBeGreaterThan(0);
    expect(await db.xpLedger.count()).toBe(0);
  });

  it('does not touch the XP of finished module activities', async () => {
    await tracker.start('chess', true);
    activeFor(30);
    const outcome = await recordModuleSession({ id: 'game-xp' });
    tracker.route(null);
    await tracker.idle();
    expect(outcome.xpAwarded).toBe(15);
    expect((await loadTrainingData(db, clock.now())).totalXp).toBe(15);
  });

  it('the engine says why an automatic session earned nothing', async () => {
    const result = await engine.recordSession({
      id: 'auto-chess-2026-11-25-1',
      moduleId: 'chess',
      activityType: 'practice_session',
      source: 'timer',
      startedAt: at(9),
      endedAt: at(9, 30),
    });
    expect(result.ok && result.value.xpAwarded).toBe(0);
    expect(result.ok && result.value.noXpReason).toMatch(/automatically/);
  });
});

describe('drafts', () => {
  it('round-trips, ignores corrupt rows and clears', async () => {
    await saveAutoDrafts(
      db,
      { a: { moduleId: 'go', date: '2026-11-25', spans: [[1000, 5000]] } },
      1,
    );
    await db.drafts.put({ key: 'auto-time:bad', value: { nope: true }, updatedAt: 1 });
    expect(await loadAutoDrafts(db)).toEqual([
      { moduleId: 'go', date: '2026-11-25', spans: [[1000, 5000]] },
    ]);
    await saveAutoDrafts(db, {}, 2); // nothing pending: stale rows are removed
    expect(await loadAutoDrafts(db)).toEqual([]);
    await db.drafts.put({ key: 'auto-time:x', value: 1, updatedAt: 1 });
    await clearAutoDrafts(db);
    expect(await db.drafts.where('key').startsWith('auto-time:').count()).toBe(0);
  });

  it('does not touch the running skill timer draft', async () => {
    await db.drafts.put({ key: 'session', value: { sessionId: 's', startedAt: 1 }, updatedAt: 1 });
    await saveAutoDrafts(db, {}, 2);
    await clearAutoDrafts(db);
    expect(await db.drafts.get('session')).toBeDefined();
  });

  it('time under a second is not written', async () => {
    await saveAutoDrafts(db, { a: { moduleId: 'go', date: '2026-11-25', spans: [[0, 500]] } }, 1);
    expect(await db.drafts.count()).toBe(0);
  });
});
