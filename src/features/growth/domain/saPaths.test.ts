import { describe, expect, it } from 'vitest';
import { JAVA_PATHS } from '@/features/java/domain/content';
import { validatePaths } from '@/features/learning/domain/learning';
import { TOOLS_PATHS } from '@/features/tools/domain/content';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { growthSA } from '@/i18n/vi/growthSA';
import { SA_PATHS } from './saPaths';

const EXPECTED_PATH_IDS = ['sa-mindset', 'sa-design', 'sa-platform', 'sa-communication'];

const lessons = SA_PATHS.flatMap((p) => p.lessons);

/** Every English string of the Solution Architect paths that the UI translates. */
function saStrings(): string[] {
  const out: string[] = [];
  for (const path of SA_PATHS) {
    out.push(path.title, path.summary);
    for (const lesson of path.lessons) {
      out.push(lesson.title, lesson.summary);
      for (const block of lesson.blocks) {
        if (block.kind === 'p' || block.kind === 'tip') out.push(block.text);
        else if (block.kind === 'list') out.push(...block.items);
        else if (block.caption) out.push(block.caption); // code itself is never translated
      }
      for (const question of lesson.quiz) {
        out.push(question.prompt, ...question.options, question.explain);
      }
    }
  }
  return out;
}

describe('Solution Architect content', () => {
  it('has the four paths in order', () => {
    expect(SA_PATHS.map((p) => p.id)).toEqual(EXPECTED_PATH_IDS);
    for (const path of SA_PATHS) expect(path.lessons, path.id).toHaveLength(5);
  });

  it('has 20 well-formed lessons', () => {
    expect(lessons).toHaveLength(20);
    expect(validatePaths(SA_PATHS)).toEqual([]);
  });

  it('uses unique, sa-prefixed lesson ids that do not collide with Java or Tools', () => {
    const ids = lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id.startsWith('sa-'), id).toBe(true);
    const others = new Set(
      [...JAVA_PATHS, ...TOOLS_PATHS].flatMap((p) => [p.id, ...p.lessons.map((l) => l.id)]),
    );
    for (const id of [...ids, ...SA_PATHS.map((p) => p.id)]) {
      expect(others.has(id), id).toBe(false);
    }
  });

  it('sizes each lesson sensibly', () => {
    for (const lesson of lessons) {
      expect(lesson.blocks.length, lesson.id).toBeGreaterThanOrEqual(6);
      expect(lesson.blocks.length, lesson.id).toBeLessThanOrEqual(10);
      expect(lesson.minutes, lesson.id).toBeGreaterThanOrEqual(5);
      expect(lesson.minutes, lesson.id).toBeLessThanOrEqual(15);
      expect(lesson.summary.length, lesson.id).toBeGreaterThan(10);
      expect(
        lesson.blocks.some((b) => b.kind === 'tip'),
        `${lesson.id} needs a tip`,
      ).toBe(true);
    }
  });

  it('has three questions of four distinct options with a valid answer', () => {
    for (const lesson of lessons) {
      expect(lesson.quiz, lesson.id).toHaveLength(3);
      for (const q of lesson.quiz) {
        expect(q.options, `${lesson.id}: ${q.prompt}`).toHaveLength(4);
        expect(new Set(q.options).size, `${lesson.id}: ${q.prompt}`).toBe(4);
        expect(Number.isInteger(q.correct)).toBe(true);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(4);
      }
    }
  });

  it('does not always put the right answer in the same position', () => {
    const positions = new Set(lessons.flatMap((l) => l.quiz.map((q) => q.correct)));
    expect(positions.size).toBeGreaterThanOrEqual(3);
  });
});

describe('Solution Architect in Vietnamese', () => {
  it('collects the strings (guards against matching nothing)', () => {
    expect(saStrings().length).toBeGreaterThan(500);
  });

  it('has a Vietnamese entry for every lesson, quiz and caption string', () => {
    expect(missingTranslations(saStrings())).toEqual([]);
  });

  it('keeps placeholders consistent and never leaves an entry empty', () => {
    expect(placeholderMismatches(Object.keys(growthSA))).toEqual([]);
    expect(Object.values(growthSA).filter((v) => v.trim() === '')).toEqual([]);
  });

  it('translates the lesson titles and quiz questions rather than copying English', () => {
    const copied = saStrings().filter((s) => /^[A-Z][a-z]+ .*\?$/.test(s) && growthSA[s] === s);
    expect(copied).toEqual([]);
  });

  it('has no dictionary entry that the content no longer uses', () => {
    const used = new Set(saStrings());
    expect(Object.keys(growthSA).filter((k) => !used.has(k))).toEqual([]);
  });
});
