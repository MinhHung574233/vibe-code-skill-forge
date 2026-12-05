import { t } from '@/i18n/core';

/**
 * Spaced repetition (SM-2) for algorithm recall cards. The same idea as the vocabulary cards: a
 * case you recall easily comes back after longer and longer gaps; a case you forget starts over.
 * Pure and deterministic: callers pass `now`.
 */
export type Grade = 'again' | 'hard' | 'good' | 'easy';
export const GRADES: readonly Grade[] = ['again', 'hard', 'good', 'easy'];

const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };

export const DAY_MS = 24 * 60 * 60 * 1000;
/** A forgotten case comes back in the same session, after this long. */
export const RELEARN_DELAY_MS = 10 * 60 * 1000;
export const MIN_EASE = 1.3;
export const START_EASE = 2.5;

export interface RecallCard {
  state: 'learning' | 'review';
  /** SM-2 ease factor, never below 1.3. */
  ease: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  /** Epoch ms when the card is next due. */
  dueAt: number;
}

export const NEW_RECALL_CARD: RecallCard = {
  state: 'learning',
  ease: START_EASE,
  intervalDays: 0,
  repetitions: 0,
  lapses: 0,
  dueAt: 0,
};

/** The next state of a card after it is graded. */
export function reviewCard(card: RecallCard, grade: Grade, now: number): RecallCard {
  const q = QUALITY[grade];
  const ease = Math.max(MIN_EASE, card.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  if (q < 3) {
    return {
      state: 'learning',
      ease,
      intervalDays: 0,
      repetitions: 0,
      lapses: card.lapses + (card.repetitions > 0 || card.state === 'review' ? 1 : 0),
      dueAt: now + RELEARN_DELAY_MS,
    };
  }
  const repetitions = card.repetitions + 1;
  const intervalDays =
    repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(card.intervalDays * ease);
  return {
    state: 'review',
    ease,
    intervalDays,
    repetitions,
    lapses: card.lapses,
    dueAt: now + intervalDays * DAY_MS,
  };
}

/** Short label for a grade button: when the case would come back ("10 min", "1 day", "2 wk"). */
export function describeNextReview(card: RecallCard, grade: Grade, now: number): string {
  const next = reviewCard(card, grade, now);
  if (next.intervalDays === 0) return t('{n} min', { n: Math.round(RELEARN_DELAY_MS / 60_000) });
  if (next.intervalDays < 14)
    return next.intervalDays === 1 ? t('1 day') : t('{n} days', { n: next.intervalDays });
  if (next.intervalDays < 60) return t('{n} wk', { n: Math.round(next.intervalDays / 7) });
  return t('{n} mo', { n: Math.round(next.intervalDays / 30) });
}

export interface RecallQueueOptions {
  now: number;
  /** New cases allowed in one session. */
  newLimit?: number;
  maxReviews?: number;
}

export interface RecallQueue {
  /** Due cases, most overdue first, then new cases in `ids` order. */
  ids: string[];
  dueCount: number;
  newCount: number;
}

/**
 * What to practise now: due cards first (most overdue first), then new ones in the given order,
 * up to `newLimit`. Cards that are not due yet wait.
 */
export function buildRecallQueue(
  ids: readonly string[],
  cards: Readonly<Record<string, RecallCard>>,
  { now, newLimit = 5, maxReviews = 30 }: RecallQueueOptions,
): RecallQueue {
  const dueAt = (id: string) => cards[id]?.dueAt ?? Infinity;
  const due = ids
    .filter((id) => dueAt(id) <= now)
    .sort((a, b) => dueAt(a) - dueAt(b))
    .slice(0, maxReviews);
  const fresh = ids.filter((id) => cards[id] === undefined).slice(0, newLimit);
  return { ids: [...due, ...fresh], dueCount: due.length, newCount: fresh.length };
}

/** When the next card is due among `ids` (null if none is scheduled). */
export function nextDueAt(
  ids: readonly string[],
  cards: Readonly<Record<string, RecallCard>>,
): number | null {
  let next: number | null = null;
  for (const id of ids) {
    const card = cards[id];
    if (card && (next === null || card.dueAt < next)) next = card.dueAt;
  }
  return next;
}

/** A case counts as known once you have recalled it three times in a row across days. */
export const isRecallKnown = (card: Pick<RecallCard, 'state' | 'repetitions'>) =>
  card.state === 'review' && card.repetitions >= 3;
