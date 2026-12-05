import type { Clock } from '@/core/time/clock';
import { toLocalDate } from '@/core/time/localDate';
import {
  IDLE_FLUSH_MS,
  initialState,
  interact,
  mergePending,
  removePending,
  setModule,
  setVisible,
  settle,
  spanMs,
  type TrackerState,
} from '@/core/training/activeTime';
import { MIN_SESSION_SEC } from '@/core/training/config';
import type { SkillForgeDB } from '@/db/schema';
import type { SessionManager, TrainingEngine } from '../domain/session';
import {
  clearAutoDrafts,
  flushEntry,
  loadAutoDrafts,
  reconcileAutoSessions,
  saveAutoDrafts,
} from './autoTime';

export interface TrackerDeps {
  db: SkillForgeDB;
  engine: TrainingEngine & SessionManager;
  clock: Pick<Clock, 'now'>;
}

/**
 * Turns the learner's presence into practice sessions without a Start or Finish button.
 *
 * It owns one {@link TrackerState} and is driven from outside: `interaction`, `visibility`,
 * `route`, and `tick` (about every 15 s). Nothing here touches the DOM, so it is tested with
 * fake events. Everything that writes goes through one queue, so a flush never overlaps another
 * flush or a save of the drafts.
 *
 * When time is saved as a session:
 *  - the learner leaves a module (the time of that module),
 *  - there was no interaction for 5 minutes (everything pending),
 *  - the app starts and finds time left from an earlier run (everything pending).
 * While the learner is working, pending time only lives in the draft.
 */
export class AutoTimeTracker {
  private state: TrackerState;
  private dirty = false;
  private queue: Promise<unknown> = Promise.resolve();
  private hiddenAt: number | null = null;
  /** The interaction an idle flush was already attempted for (so ticks do not repeat it). */
  private idleFlushedFor: number | null = null;
  private active = true;

  constructor(private readonly deps: TrackerDeps) {
    this.state = initialState(null, false, deps.clock.now());
  }

  /** Begins tracking: restores saved time (a reload, a suspended app) and saves old leftovers. */
  start(moduleId: string | null, visible: boolean): Promise<void> {
    const now = this.deps.clock.now();
    this.state = { ...initialState(moduleId, visible, now), pending: this.state.pending };
    return this.enqueue(async () => {
      const saved = await loadAutoDrafts(this.deps.db);
      this.state = mergePending(this.state, saved);
      await this.flush(saved.map((e) => `${e.moduleId}:${e.date}`));
    });
  }

  /** Stops tracking; time already credited is saved to the draft. */
  stop(): Promise<void> {
    this.state = settle(this.state, this.deps.clock.now());
    this.active = false;
    this.dirty = true;
    return this.enqueue(() => this.persist());
  }

  /** Turns tracking off for good: pending time is thrown away, nothing is recorded. */
  discard(): Promise<void> {
    this.active = false;
    this.state = { ...this.state, pending: {} };
    return this.enqueue(() => clearAutoDrafts(this.deps.db));
  }

  interaction(): void {
    if (!this.active) return;
    this.state = interact(this.state, this.deps.clock.now());
    this.dirty = true;
  }

  visibility(visible: boolean): void {
    if (!this.active) return;
    const now = this.deps.clock.now();
    const wasVisible = this.state.visible;
    this.state = setVisible(this.state, visible, now);
    this.dirty = true;
    if (!visible && wasVisible) {
      this.hiddenAt = now;
      // The page may be suspended or killed any moment: get the time into the draft now.
      void this.enqueue(() => this.persist());
    } else if (visible && !wasVisible) {
      const away = this.hiddenAt === null ? 0 : now - this.hiddenAt;
      this.hiddenAt = null;
      if (away >= IDLE_FLUSH_MS) void this.flushAll();
    }
  }

  route(moduleId: string | null): void {
    if (!this.active) return;
    const left = this.state.moduleId;
    this.state = setModule(this.state, moduleId, this.deps.clock.now());
    this.dirty = true;
    if (left !== null && left !== moduleId) void this.flushModule(left);
  }

  /** Called about every 15 s: credits time, saves the draft, saves time after a long idle. */
  tick(): Promise<void> {
    if (!this.active) return Promise.resolve();
    const now = this.deps.clock.now();
    this.state = settle(this.state, now);
    const anchor = this.state.anchor;
    const idle = anchor !== null && now - anchor >= IDLE_FLUSH_MS && this.idleFlushedFor !== anchor;
    if (idle) {
      this.idleFlushedFor = anchor;
      return this.flushAll();
    }
    if (!this.dirty) return Promise.resolve();
    return this.enqueue(() => this.persist());
  }

  /** Pending seconds per module and date (for tests and diagnostics). */
  pendingSeconds(): Record<string, number> {
    return Object.fromEntries(
      Object.entries(this.state.pending).map(([key, e]) => [
        key,
        Math.floor(spanMs(e.spans) / 1000),
      ]),
    );
  }

  /** Resolves when everything queued so far has finished. */
  idle(): Promise<void> {
    return this.enqueue(() => Promise.resolve());
  }

  flushModule(moduleId: string): Promise<void> {
    const keys = Object.values(this.state.pending)
      .filter((e) => e.moduleId === moduleId)
      .map((e) => `${e.moduleId}:${e.date}`);
    return this.enqueue(() => this.flush(keys));
  }

  flushAll(): Promise<void> {
    return this.enqueue(() => this.flush(Object.keys(this.state.pending)));
  }

  // --- internals ---------------------------------------------------------------------------

  private enqueue(job: () => Promise<void>): Promise<void> {
    const run = this.queue.then(job).catch(() => {
      // Storage trouble must never break the screen the learner is using; the time stays in
      // memory and the draft and is tried again on the next flush.
    });
    this.queue = run;
    return run;
  }

  private async persist(): Promise<void> {
    this.dirty = false;
    try {
      await saveAutoDrafts(this.deps.db, this.state.pending, this.deps.clock.now());
    } catch (cause) {
      this.dirty = true;
      throw cause;
    }
  }

  /** Saves the given pending entries as sessions. Runs inside the queue. */
  private async flush(keys: readonly string[]): Promise<void> {
    const today = toLocalDate(this.deps.clock.now());
    for (const key of keys) {
      const entry = this.state.pending[key];
      if (!entry) continue;
      const outcome = await flushEntry(this.deps, entry);
      if (outcome.kind === 'failed') continue;
      this.state = removePending(this.state, key, outcome.consumed);
      // Under a minute left on a day that is over cannot grow any more: let it go.
      const left = this.state.pending[key];
      if (left && entry.date < today && spanMs(left.spans) < MIN_SESSION_SEC * 1000) {
        this.state = removePending(this.state, key, left.spans);
      }
      this.dirty = true;
    }
    await this.persist();
    await reconcileAutoSessions(this.deps, this.deps.clock.now());
  }
}
