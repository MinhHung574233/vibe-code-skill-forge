import { useLiveQuery } from 'dexie-react-hooks';
import { useMemo } from 'react';
import { systemClock } from '@/core/time/clock';
import { getDb } from '@/db/boot';
import { useTrainingEngine } from '@/features/training/ui/useTraining';
import { LessonService } from '../data/lessonService';

export function useLessonService(): LessonService {
  const engine = useTrainingEngine();
  return useMemo(() => new LessonService(getDb(), systemClock, engine), [engine]);
}

/** Ids of the completed lessons; undefined while the first read is still running. */
export function useCompleted(): Set<string> | undefined {
  const service = useLessonService();
  return useLiveQuery(() => service.completedIds(), [service]);
}
