import { z } from 'zod';
import { addDays, toLocalDate } from '@/core/time/localDate';
import {
  autoSessionId,
  isAutoSessionId,
  mergeSpans,
  planAutoSession,
  spanMs,
  subtractSpans,
  type AutoSessionPlan,
  type PendingEntry,
  type Span,
} from '@/core/training/activeTime';
import { MIN_SESSION_SEC } from '@/core/training/config';
import type { SessionRow } from '@/db/rows';
import type { SkillForgeDB } from '@/db/schema';
import type { SessionManager, TrainingEngine } from '../domain/session';

/**
 * Storage and recording for automatic practice time. Pending active time lives in the `drafts`
 * table (one row per module and date) so a reload or an iOS suspension loses almost nothing, and
 * becomes ordinary `practice_session` rows in the training engine when it is flushed.
 */
const DRAFT_PREFIX = 'auto-time:';
export const autoDraftKey = (moduleId: string, date: string): string =>
  `${DRAFT_PREFIX}${moduleId}:${date}`;

/** Less than this is not worth a write (it also keeps idle test databases clean). */
const MIN_PERSISTED_MS = 1000;

const SpanSchema = z.tuple([z.number().int(), z.number().int()]);
const DraftSchema = z.object({
  moduleId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  spans: z.array(SpanSchema),
});

export async function loadAutoDrafts(db: SkillForgeDB): Promise<PendingEntry[]> {
  const rows = await db.drafts.where('key').startsWith(DRAFT_PREFIX).toArray();
  const entries: PendingEntry[] = [];
  for (const row of rows) {
    const parsed = DraftSchema.safeParse(row.value);
    if (parsed.success) {
      entries.push({ ...parsed.data, spans: mergeSpans(parsed.data.spans) });
    }
  }
  return entries;
}

/** Makes the stored drafts match `pending`: rows are written, replaced or removed. */
export async function saveAutoDrafts(
  db: SkillForgeDB,
  pending: Readonly<Record<string, PendingEntry>>,
  now: number,
): Promise<void> {
  const wanted = new Map<string, PendingEntry>();
  for (const entry of Object.values(pending)) {
    if (spanMs(entry.spans) >= MIN_PERSISTED_MS) {
      wanted.set(autoDraftKey(entry.moduleId, entry.date), entry);
    }
  }
  await db.transaction('rw', db.drafts, async () => {
    const stored = await db.drafts.where('key').startsWith(DRAFT_PREFIX).primaryKeys();
    const stale = stored.filter((key) => !wanted.has(key));
    if (stale.length > 0) await db.drafts.bulkDelete(stale);
    for (const [key, entry] of wanted) {
      await db.drafts.put({
        key,
        value: { moduleId: entry.moduleId, date: entry.date, spans: entry.spans },
        updatedAt: now,
      });
    }
  });
}

export async function clearAutoDrafts(db: SkillForgeDB): Promise<void> {
  const keys = await db.drafts.where('key').startsWith(DRAFT_PREFIX).primaryKeys();
  if (keys.length > 0) await db.drafts.bulkDelete(keys);
}

/** The skill that belongs to a module (the seeded Rubik, Chess, ... skills), if there is one. */
async function skillIdForModule(db: SkillForgeDB, moduleId: string): Promise<string | undefined> {
  const skills = await db.skills.where('moduleId').equals(moduleId).toArray();
  return skills
    .filter((s) => s.isArchived === 0 && s.deletedAt === undefined)
    .sort((a, b) => a.createdAt - b.createdAt)[0]?.id;
}

/**
 * Time ranges of sessions the module recorded itself (finished games, lessons, flashcard and
 * Rubik sessions, manual logs): from the date `fromDate` on, since a session is filed under the
 * date it ended. Automatic sessions are excluded.
 */
export async function moduleSessionRanges(
  db: SkillForgeDB,
  moduleId: string,
  fromDate: string,
): Promise<Span[]> {
  const rows = await db.sessions.where('localDate').aboveOrEqual(fromDate).toArray();
  return rows
    .filter((s) => s.moduleId === moduleId && !isAutoSessionId(s.id))
    .map((s): Span => [s.startedAt, s.endedAt]);
}

export interface FlushDeps {
  db: SkillForgeDB;
  engine: TrainingEngine & SessionManager;
}

export type FlushOutcome =
  /** Saved, or already saved earlier (same id): either way the spans are accounted for. */
  | { kind: 'recorded'; consumed: Span[]; remaining: Span[] }
  /** Too little left to record; `consumed` is time other sessions already counted. */
  | { kind: 'waiting'; consumed: Span[]; remaining: Span[] }
  /** The engine refused (for example the database is busy): keep everything pending. */
  | { kind: 'failed' };

function sessionInput(
  moduleId: string,
  date: string,
  plan: AutoSessionPlan,
  skillId: string | undefined,
  id = autoSessionId(moduleId, date, plan.startedAt),
) {
  return {
    id,
    moduleId,
    activityType: 'practice_session' as const,
    ...(skillId ? { skillId } : {}),
    startedAt: plan.startedAt,
    endedAt: plan.endedAt,
    source: 'timer' as const,
    // The active spans stay with the session so later module sessions can be reconciled with it.
    result: { auto: true, spans: plan.spans },
  };
}

/**
 * Saves one pending entry as a session, leaving out time already covered by the module's own
 * sessions. The id is derived from the first tracked instant, so flushing the same time twice
 * (a crash between saving and clearing the draft) is recognised by the engine as a duplicate.
 */
export async function flushEntry(deps: FlushDeps, entry: PendingEntry): Promise<FlushOutcome> {
  const covered = await moduleSessionRanges(deps.db, entry.moduleId, entry.date);
  const { plan, remaining, consumed } = planAutoSession(entry.spans, covered, MIN_SESSION_SEC);
  if (!plan) return { kind: 'waiting', consumed, remaining };

  const skillId = await skillIdForModule(deps.db, entry.moduleId);
  const result = await deps.engine.recordSession(
    sessionInput(entry.moduleId, entry.date, plan, skillId),
  );
  if (!result.ok) return { kind: 'failed' };
  return { kind: 'recorded', consumed, remaining };
}

const StoredSpansSchema = z.array(SpanSchema);

/**
 * A game, lesson or review that finishes AFTER some of its time was already saved automatically
 * (a flush happened mid-activity) would otherwise be counted twice. This looks at recent
 * automatic sessions, and where one overlaps a session of its own module it is replaced by a
 * shorter one that leaves that time out (or removed when under a minute is left). Running it
 * again changes nothing. Returns how many automatic sessions were adjusted.
 */
export async function reconcileAutoSessions(deps: FlushDeps, now: number): Promise<number> {
  const since = addDays(toLocalDate(now), -2);
  const recent = await deps.db.sessions.where('localDate').aboveOrEqual(since).toArray();
  const autos = recent.filter((s) => isAutoSessionId(s.id));
  let adjusted = 0;
  for (const auto of autos) {
    if (await reconcileOne(deps, auto)) adjusted += 1;
  }
  return adjusted;
}

async function reconcileOne(deps: FlushDeps, auto: SessionRow): Promise<boolean> {
  const stored = StoredSpansSchema.safeParse(auto.result?.['spans']);
  if (!stored.success) return false;
  const covered = await moduleSessionRanges(deps.db, auto.moduleId, auto.localDate);
  const free = subtractSpans(stored.data, covered);
  const freeSec = Math.floor(spanMs(free) / 1000);
  if (freeSec >= auto.durationSec) return false;

  if (freeSec >= MIN_SESSION_SEC) {
    const { plan } = planAutoSession(free, [], MIN_SESSION_SEC);
    if (!plan) return false;
    // Same base id, new length: repeating the reconciliation is a recognised duplicate.
    const baseId = auto.id.split('~')[0] ?? auto.id;
    const saved = await deps.engine.recordSession(
      sessionInput(auto.moduleId, auto.localDate, plan, auto.skillId, `${baseId}~${freeSec}`),
    );
    if (!saved.ok) return false;
  }
  const removed = await deps.engine.deleteSession(auto.id);
  return removed.ok;
}
