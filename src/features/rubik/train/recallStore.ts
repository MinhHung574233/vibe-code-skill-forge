import { useCallback, useState } from 'react';
import { reviewCard, NEW_RECALL_CARD, type Grade, type RecallCard } from './srs';

/**
 * Recall-card schedules live in localStorage: the existing `algorithmProgress` table has only
 * a status per algorithm, and a Dexie schema change is not needed for a small per-device map
 * (a few dozen entries).
 */
export const RECALL_KEY = 'sf-rubik-recall';

export type RecallCards = Record<string, RecallCard>;

function isCard(value: unknown): value is RecallCard {
  const v = value as Partial<RecallCard> | null;
  return (
    !!v &&
    (v.state === 'learning' || v.state === 'review') &&
    typeof v.ease === 'number' &&
    typeof v.intervalDays === 'number' &&
    typeof v.repetitions === 'number' &&
    typeof v.lapses === 'number' &&
    typeof v.dueAt === 'number'
  );
}

/** Reads stored cards; anything unreadable is ignored rather than breaking the screen. */
export function parseRecallCards(raw: string | null): RecallCards {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    const out: RecallCards = {};
    for (const [id, card] of Object.entries(data)) if (isCard(card)) out[id] = card;
    return out;
  } catch {
    return {};
  }
}

export function loadRecallCards(): RecallCards {
  try {
    return parseRecallCards(localStorage.getItem(RECALL_KEY));
  } catch {
    return {};
  }
}

function saveRecallCards(cards: RecallCards): void {
  try {
    localStorage.setItem(RECALL_KEY, JSON.stringify(cards));
  } catch {
    // Storage full or blocked: the session still works, it just is not remembered.
  }
}

/** The cards, plus a function that grades one and stores the result. */
export function useRecallCards(): [RecallCards, (algId: string, grade: Grade) => RecallCard] {
  const [cards, setCards] = useState<RecallCards>(loadRecallCards);
  const grade = useCallback((algId: string, g: Grade): RecallCard => {
    // Read the latest stored value so two tabs do not overwrite each other's progress.
    const latest = loadRecallCards();
    const next = reviewCard(latest[algId] ?? NEW_RECALL_CARD, g, Date.now());
    const merged = { ...latest, [algId]: next };
    saveRecallCards(merged);
    setCards(merged);
    return next;
  }, []);
  return [cards, grade];
}
