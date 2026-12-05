import {
  recordAnswer,
  recordDaily,
  sanitizeDaily,
  sanitizeMissed,
  type DailyState,
  type MissedMap,
} from '../domain/practice';
import type { LocalDate } from '@/core/time/localDate';

/**
 * Practice progress lives in localStorage, one key per module: it is small, needs no schema
 * change, and every read and write tolerates storage being blocked or holding garbage.
 */
const missedKey = (moduleId: string) => `sf-missed-${moduleId}`;
const dailyKey = (moduleId: string) => `sf-daily-${moduleId}`;

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? null : (JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: practice still works, it just is not remembered */
  }
}

export function loadMissed(moduleId: string): MissedMap {
  return sanitizeMissed(readJson(missedKey(moduleId)));
}

/** Records one answer and returns the new map. */
export function recordStoredAnswer(moduleId: string, id: string, correct: boolean): MissedMap {
  const next = recordAnswer(loadMissed(moduleId), id, correct);
  writeJson(missedKey(moduleId), next);
  return next;
}

export function loadDaily(moduleId: string): DailyState {
  return sanitizeDaily(readJson(dailyKey(moduleId)));
}

export function saveDailyResult(
  moduleId: string,
  date: LocalDate,
  correct: number,
  total: number,
): DailyState {
  const next = recordDaily(loadDaily(moduleId), date, correct, total);
  writeJson(dailyKey(moduleId), next);
  return next;
}
