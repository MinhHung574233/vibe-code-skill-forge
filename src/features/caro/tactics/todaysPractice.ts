import { LEVELS, type Level } from '../domain/ai/levels';
import type { CaroStats } from '../domain/stats';
import { CHAPTERS } from '../handbook/content';
import type { HandbookProgress } from '../handbook/progress';
import type { ChapterId } from '../handbook/types';
import { TIERS, type Puzzle, type TierId } from './model';
import { tierCounts, type TacticsProgress } from './progress';
import { PUZZLES } from './puzzles';

/** The one next step the Caro home suggests. */
export type Practice =
  | {
      readonly kind: 'tactics';
      readonly tier: TierId;
      readonly solved: number;
      readonly total: number;
    }
  | { readonly kind: 'chapter'; readonly chapter: ChapterId }
  | { readonly kind: 'game'; readonly level: Level };

interface Input {
  readonly tactics: TacticsProgress;
  readonly handbook: HandbookProgress;
  /** The record so far; undefined while it loads (then a game is suggested only as a last resort). */
  readonly stats?: Pick<CaroStats, 'byLevel'> | undefined;
  readonly bank?: readonly Puzzle[];
}

/**
 * What to practise next, from the person's own data, in this order:
 *  1. the first handbook chapter, if it has never been opened;
 *  2. the easy tactics level, until all its puzzles are solved;
 *  3. any other handbook chapter not opened yet;
 *  4. the next tactics level with puzzles left;
 *  5. a game, at the lowest level they have not won yet (Hard once they have won them all).
 */
export function todaysPractice({ tactics, handbook, stats, bank = PUZZLES }: Input): Practice {
  const opened = new Set<string>(handbook.opened ?? []);
  if (handbook.lastChapter) opened.add(handbook.lastChapter);
  const firstChapter = CHAPTERS[0];
  if (firstChapter && !opened.has(firstChapter.id)) {
    return { kind: 'chapter', chapter: firstChapter.id };
  }
  const counts = tierCounts(tactics, bank);
  const open = (tier: TierId) => counts.find((c) => c.tier === tier && c.solved < c.total);
  const easy = open('easy');
  if (easy) return { kind: 'tactics', tier: 'easy', solved: easy.solved, total: easy.total };
  const unread = CHAPTERS.find((chapter) => !opened.has(chapter.id));
  if (unread) return { kind: 'chapter', chapter: unread.id };
  for (const tier of TIERS) {
    const count = open(tier);
    if (count) return { kind: 'tactics', tier, solved: count.solved, total: count.total };
  }
  const level = LEVELS.find((value) => (stats?.byLevel[value].won ?? 0) === 0) ?? 'hard';
  return { kind: 'game', level };
}
