import { describe, expect, it } from 'vitest';
import { JAVA_PATHS } from '@/features/java/domain/content';
import { validatePaths } from '@/features/learning/domain/learning';
import { TOOLS_PATHS } from '@/features/tools/domain/content';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { VI } from '@/i18n/vi';
import { growthCore } from '@/i18n/vi/growthCore';
import { CORE_PATHS } from './corePaths';

const lessons = CORE_PATHS.flatMap((p) => p.lessons);

/** Every English string of the core lessons that the UI translates (code is never translated). */
function coreStrings(): string[] {
  const out: string[] = [];
  for (const path of CORE_PATHS) {
    out.push(path.title, path.summary);
    for (const lesson of path.lessons) {
      out.push(lesson.title, lesson.summary);
      for (const block of lesson.blocks) {
        if (block.kind === 'p' || block.kind === 'tip') out.push(block.text);
        else if (block.kind === 'list') out.push(...block.items);
        else if (block.caption) out.push(block.caption);
      }
      for (const question of lesson.quiz) {
        out.push(question.prompt, ...question.options, question.explain);
      }
    }
  }
  return out;
}

describe('core career skills paths', () => {
  it('has the three paths with four lessons each', () => {
    expect(CORE_PATHS.map((p) => p.id)).toEqual([
      'core-communication',
      'core-thinking',
      'core-habits',
    ]);
    expect(CORE_PATHS.map((p) => p.level)).toEqual(['beginner', 'intermediate', 'beginner']);
    for (const path of CORE_PATHS) expect(path.lessons, path.id).toHaveLength(4);
    expect(lessons).toHaveLength(12);
  });

  it('is well formed according to the shared lesson validator', () => {
    expect(validatePaths(CORE_PATHS)).toEqual([]);
  });

  it('has unique core- lesson ids that do not collide with Java or Developer Tools', () => {
    const ids = lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id.startsWith('core-'), id).toBe(true);
    const others = new Set(
      [...JAVA_PATHS, ...TOOLS_PATHS].flatMap((p) => [p.id, ...p.lessons.map((l) => l.id)]),
    );
    for (const id of [...ids, ...CORE_PATHS.map((p) => p.id)]) {
      expect(others.has(id), id).toBe(false);
    }
  });

  it('gives each lesson 6 to 9 blocks, 5 to 10 minutes and a one-line summary', () => {
    for (const lesson of lessons) {
      expect(lesson.blocks.length, lesson.id).toBeGreaterThanOrEqual(6);
      expect(lesson.blocks.length, lesson.id).toBeLessThanOrEqual(9);
      expect(lesson.minutes, lesson.id).toBeGreaterThanOrEqual(5);
      expect(lesson.minutes, lesson.id).toBeLessThanOrEqual(10);
      expect(lesson.summary.length, lesson.id).toBeGreaterThan(20);
      expect(lesson.summary.includes('\n'), lesson.id).toBe(false);
    }
  });

  it('ends every lesson with a do-this-tomorrow tip', () => {
    for (const lesson of lessons) {
      const last = lesson.blocks[lesson.blocks.length - 1];
      expect(last?.kind, lesson.id).toBe('tip');
      expect(last?.kind === 'tip' && last.text.startsWith('Do this tomorrow'), lesson.id).toBe(
        true,
      );
    }
  });

  it('has three questions of four distinct options with a valid answer and an explanation', () => {
    for (const lesson of lessons) {
      expect(lesson.quiz, lesson.id).toHaveLength(3);
      for (const q of lesson.quiz) {
        expect(q.options, q.prompt).toHaveLength(4);
        expect(new Set(q.options).size, q.prompt).toBe(4);
        expect(q.correct, q.prompt).toBeGreaterThanOrEqual(0);
        expect(q.correct, q.prompt).toBeLessThan(4);
        expect(q.explain.length, q.prompt).toBeGreaterThan(30);
      }
    }
  });

  it('does not always put the right answer in the same place', () => {
    const positions = new Set(lessons.flatMap((l) => l.quiz.map((q) => q.correct)));
    expect(positions.size).toBe(4);
  });

  it('has a Vietnamese translation for every English string', () => {
    expect(missingTranslations(coreStrings())).toEqual([]);
  });

  it('keeps {placeholders} equal and has no empty entry', () => {
    expect(placeholderMismatches(coreStrings())).toEqual([]);
    for (const [en, vi] of Object.entries(growthCore)) {
      expect(vi.trim(), en).not.toBe('');
      expect(VI[en], en).toBe(vi);
    }
  });

  it('translates the prose instead of copying it', () => {
    const same = coreStrings().filter((s) => s.length > 40 && VI[s] === s);
    expect(same).toEqual([]);
  });
});
