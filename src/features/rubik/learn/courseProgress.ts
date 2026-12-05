import { useCallback, useState } from 'react';

/** Completed chapter ids live on the device only (like the other module preferences). */
export const COURSE_KEY = 'sf-rubik-course';

export function readCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(COURSE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === 'string'));
  } catch {
    return new Set();
  }
}

export function writeCompleted(ids: ReadonlySet<string>): void {
  try {
    localStorage.setItem(COURSE_KEY, JSON.stringify([...ids]));
  } catch {
    /* progress is a convenience: if storage is full or blocked the chapter still opens */
  }
}

/** Completed chapters, and a way to mark one done (kept in `localStorage`). */
export function useCourseProgress(): {
  completed: ReadonlySet<string>;
  complete: (id: string) => void;
} {
  const [completed, setCompleted] = useState<ReadonlySet<string>>(readCompleted);
  const complete = useCallback((id: string) => {
    setCompleted((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      writeCompleted(next);
      return next;
    });
  }, []);
  return { completed, complete };
}

/** The first chapter not yet completed, or undefined when all are. */
export function nextChapterId(
  ids: readonly string[],
  completed: ReadonlySet<string>,
): string | undefined {
  return ids.find((id) => !completed.has(id));
}
