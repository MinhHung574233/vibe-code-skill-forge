import { useCallback, useState } from 'react';

const COACH_KEY = 'chess-coach';

/** Remembered choice; `fallback` until the learner has made one. */
function initialCoach(key: string, fallback: boolean): boolean {
  try {
    const stored = window.localStorage.getItem(key);
    if (stored === '1') return true;
    if (stored === '0') return false;
    return fallback;
  } catch {
    return fallback; // storage blocked (private mode): the choice only lasts for this visit
  }
}

/**
 * Coach mode is a per-device convenience, so it lives in localStorage (not in backups). Games
 * start with it off; training positions keep their own choice under `key`, on until turned off.
 */
export function useCoachPref(
  key: string = COACH_KEY,
  fallback = false,
): [boolean, (value: boolean) => void] {
  const [coach, setCoach] = useState(() => initialCoach(key, fallback));
  const update = useCallback(
    (value: boolean) => {
      setCoach(value);
      try {
        window.localStorage.setItem(key, value ? '1' : '0');
      } catch {
        // not persisted; the choice still applies to this visit
      }
    },
    [key],
  );
  return [coach, update];
}
