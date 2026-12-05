import type { DrillId, RoadmapTarget } from './roadmap';

/** Where the Rubik module lives in the app. The wiring (RubikModule) mounts the screens below. */
export const RUBIK_BASE = '/practice/rubik';

/** The course (chapters) index and a chapter page. */
export const COURSE_PATH = `${RUBIK_BASE}/learn`;
export const chapterPath = (id: string) => `${COURSE_PATH}/${id}`;

export const ROADMAP_PATH = `${RUBIK_BASE}/train/roadmap`;
export const TRAIN_PATH = `${RUBIK_BASE}/train`;
export const ALGORITHMS_PATH = `${RUBIK_BASE}/algorithms`;

export const DRILL_PATHS: Record<DrillId, string> = {
  recognise: `${TRAIN_PATH}/recognise`,
  recall: `${TRAIN_PATH}/recall`,
  'last-layer': `${TRAIN_PATH}/last-layer`,
  cross: `${TRAIN_PATH}/cross`,
  today: `${TRAIN_PATH}/today`,
};

/** The route a roadmap action points to. */
export function targetPath(target: RoadmapTarget): string {
  switch (target.kind) {
    case 'chapter':
      return chapterPath(target.id);
    case 'course':
      return COURSE_PATH;
    case 'timer':
      return RUBIK_BASE;
    case 'algorithms':
      return ALGORITHMS_PATH;
    case 'drill':
      return DRILL_PATHS[target.drill];
  }
}
