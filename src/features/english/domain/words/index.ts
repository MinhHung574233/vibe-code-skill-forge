import { CLOUD_WORDS } from './cloud';
import { TESTING_WORDS } from './testing';
import { AGILE_WORDS } from './agile';
import { MEETING_WORDS } from './meeting';
import { CAREER_WORDS } from './career';
import { PHRASAL_WORDS } from './phrasal';
import { IDIOM_WORDS } from './idiom';
import { DAILY_WORDS } from './daily';
import type { Word } from '../wordCore';

export const EXTRA_WORDS: readonly Word[] = [
  ...CLOUD_WORDS,
  ...TESTING_WORDS,
  ...AGILE_WORDS,
  ...MEETING_WORDS,
  ...CAREER_WORDS,
  ...PHRASAL_WORDS,
  ...IDIOM_WORDS,
  ...DAILY_WORDS,
];
