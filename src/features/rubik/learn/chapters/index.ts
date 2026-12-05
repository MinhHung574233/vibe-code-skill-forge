import type { Chapter } from '../types';
import { ADVANCED_CHAPTERS } from './advanced';
import { BEGINNER_CHAPTERS } from './beginner';

/** The whole course in reading order: absolute beginner first, then CFOP, then advanced. */
export const COURSE_CHAPTERS: readonly Chapter[] = [...BEGINNER_CHAPTERS, ...ADVANCED_CHAPTERS];
