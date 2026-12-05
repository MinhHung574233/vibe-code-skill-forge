import { describe, expect, it } from 'vitest';
import { JAVA_PATHS } from '@/features/java/domain/content';
import { validatePaths } from '@/features/learning/domain/learning';
import { TOOLS_PATHS } from '@/features/tools/domain/content';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { VI } from '@/i18n/vi';
import { growthMgmt } from '@/i18n/vi/growthMgmt';
import { EM_PATHS } from './emPaths';

const lessons = EM_PATHS.flatMap((p) => p.lessons);

/** Every English string of the engineering management lessons that the UI translates. */
function emStrings(): string[] {
  const out: string[] = [];
  for (const path of EM_PATHS) {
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

describe('engineering management paths', () => {
  it('has the four paths with five lessons each', () => {
    expect(EM_PATHS.map((p) => p.id)).toEqual(['em-lead', 'em-team', 'em-delivery', 'em-people']);
    expect(EM_PATHS.map((p) => p.level)).toEqual([
      'beginner',
      'intermediate',
      'intermediate',
      'advanced',
    ]);
    for (const path of EM_PATHS) expect(path.lessons, path.id).toHaveLength(5);
    expect(lessons).toHaveLength(20);
  });

  it('is well formed according to the shared lesson validator', () => {
    expect(validatePaths(EM_PATHS)).toEqual([]);
  });

  it('has unique em- lesson ids', () => {
    const ids = lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id.startsWith('em-'), id).toBe(true);
  });

  it('does not reuse an id from the Java or Developer Tools content', () => {
    const others = [...JAVA_PATHS, ...TOOLS_PATHS];
    const taken = new Set([
      ...others.map((p) => p.id),
      ...others.flatMap((p) => p.lessons.map((l) => l.id)),
    ]);
    for (const path of EM_PATHS) {
      expect(taken.has(path.id), path.id).toBe(false);
      for (const lesson of path.lessons) expect(taken.has(lesson.id), lesson.id).toBe(false);
    }
  });

  it('gives each lesson 6 to 10 blocks, 5 to 15 minutes and a three-question quiz', () => {
    for (const lesson of lessons) {
      expect(lesson.blocks.length, lesson.id).toBeGreaterThanOrEqual(6);
      expect(lesson.blocks.length, lesson.id).toBeLessThanOrEqual(10);
      expect(lesson.minutes, lesson.id).toBeGreaterThanOrEqual(5);
      expect(lesson.minutes, lesson.id).toBeLessThanOrEqual(15);
      expect(lesson.summary.trim().length, lesson.id).toBeGreaterThan(10);
      expect(lesson.quiz, lesson.id).toHaveLength(3);
      expect(
        lesson.blocks.some((b) => b.kind === 'tip'),
        lesson.id,
      ).toBe(true);
    }
  });

  it('has four distinct options and a valid answer index in every question', () => {
    for (const lesson of lessons) {
      for (const [i, q] of lesson.quiz.entries()) {
        const where = `${lesson.id} Q${i + 1}`;
        expect(q.options, where).toHaveLength(4);
        expect(new Set(q.options).size, where).toBe(4);
        expect(Number.isInteger(q.correct), where).toBe(true);
        expect(q.correct, where).toBeGreaterThanOrEqual(0);
        expect(q.correct, where).toBeLessThan(4);
      }
    }
  });
});

describe('engineering management in Vietnamese', () => {
  it('collects the strings (guards against matching nothing)', () => {
    expect(emStrings().length).toBeGreaterThan(500);
  });

  it('has a Vietnamese entry for every lesson, quiz and list string', () => {
    expect(missingTranslations(emStrings())).toEqual([]);
  });

  it('keeps placeholders consistent and never leaves an entry empty', () => {
    expect(placeholderMismatches(Object.keys(growthMgmt))).toEqual([]);
    expect(Object.values(growthMgmt).filter((v) => v.trim() === '')).toEqual([]);
  });

  it('translates headings and questions rather than copying English', () => {
    const copied = emStrings().filter((s) => /^[A-Z][a-z]+ .*\?$/.test(s) && VI[s] === s);
    expect(copied).toEqual([]);
  });
});
