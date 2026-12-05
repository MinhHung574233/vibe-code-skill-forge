import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { systemClock } from '@/core/time/clock';
import { moduleFromPath } from '@/core/training/activeTime';
import { getDb } from '@/db/boot';
import { useSetting } from '@/features/settings/ui/useSettings';
import { AutoTimeTracker } from '../data/autoTimeTracker';
import { clearAutoDrafts } from '../data/autoTime';
import { DexieTrainingEngine } from '../data/trainingEngine';

/** How often the time is credited and the draft saved (so a suspended iPhone loses little). */
export const AUTO_TIME_TICK_MS = 15_000;
/** Scroll and pointer events arrive in bursts; one every half second is plenty. */
const EVENT_THROTTLE_MS = 500;

const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'input', 'scroll'] as const;

/**
 * Counts the time the learner spends in a training module as practice, with nothing to press.
 * Mount it ONCE, below the database gate. It listens for real use (touch, keys, scrolling,
 * typing), ignores a hidden app, caps idle time, and saves sessions when the learner leaves a
 * module, goes idle or returns later. Switch it off in Settings and nothing is recorded.
 */
export function useAutoPracticeTime(): void {
  const enabled = useSetting('autoPracticeTime');
  const moduleId = moduleFromPath(useLocation().pathname);
  const moduleRef = useRef(moduleId);
  const trackerRef = useRef<AutoTimeTracker | null>(null);

  useEffect(() => {
    if (enabled !== true) return;
    const db = getDb();
    const tracker = new AutoTimeTracker({
      db,
      engine: new DexieTrainingEngine(db, systemClock),
      clock: systemClock,
    });
    trackerRef.current = tracker;
    void tracker.start(moduleRef.current, document.visibilityState !== 'hidden');

    let lastEventAt = 0;
    const onInteraction = () => {
      const now = systemClock.now();
      if (now - lastEventAt < EVENT_THROTTLE_MS) return;
      lastEventAt = now;
      tracker.interaction();
    };
    const onVisibility = () => tracker.visibility(document.visibilityState !== 'hidden');
    // pagehide also fires when the app is swiped away; the draft is saved like on hide.
    const onPageHide = () => tracker.visibility(false);
    const onPageShow = () => tracker.visibility(document.visibilityState !== 'hidden');

    for (const name of INTERACTION_EVENTS) {
      document.addEventListener(name, onInteraction, { capture: true, passive: true });
    }
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);
    const timer = window.setInterval(() => void tracker.tick(), AUTO_TIME_TICK_MS);

    return () => {
      window.clearInterval(timer);
      for (const name of INTERACTION_EVENTS) {
        document.removeEventListener(name, onInteraction, { capture: true });
      }
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
      void tracker.stop();
      trackerRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    moduleRef.current = moduleId;
    trackerRef.current?.route(moduleId);
  }, [moduleId]);

  // Switched off: forget anything not yet saved, so nothing from before can be recorded later.
  useEffect(() => {
    if (enabled === false) void clearAutoDrafts(getDb()).catch(() => undefined);
  }, [enabled]);
}
