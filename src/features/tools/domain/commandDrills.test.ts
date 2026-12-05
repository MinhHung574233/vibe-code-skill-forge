import { describe, expect, it } from 'vitest';
import { mulberry32 } from '@/features/learning/domain/practice';
import { missingTranslations } from '@/i18n/testing';
import { VI } from '@/i18n/vi';
import {
  COMMAND_MODES,
  DRILL_COUNT,
  commandDrill,
  commandQuestion,
  commandTips,
  taskDrill,
  taskQuestion,
} from './commandDrills';
import { TIPS } from './tips';

const pool = commandTips();
const SEEDS = [1, 2, 3, 7, 42, 1000];

describe('command drill source data', () => {
  it('has plenty of tips with an example, with unique examples and titles', () => {
    expect(pool.length).toBeGreaterThanOrEqual(30);
    expect(new Set(pool.map((t) => t.example)).size).toBe(pool.length);
    expect(new Set(pool.map((t) => t.title)).size).toBe(pool.length);
  });

  it('never needs a translation for a command (examples stay as typed)', () => {
    for (const tip of pool) {
      const entry = VI[tip.example];
      expect(entry === undefined || entry === tip.example, tip.id).toBe(true);
    }
  });
});

describe.each(SEEDS)('generated questions (seed %i)', (seed) => {
  it('command questions: four unique options, exactly the tip example is right, for EVERY tip', () => {
    const rng = mulberry32(seed);
    for (const tip of pool) {
      const q = commandQuestion(tip, pool, rng);
      expect(q.options, tip.id).toHaveLength(4);
      expect(new Set(q.options).size, tip.id).toBe(4);
      expect(q.options[q.correct], tip.id).toBe(tip.example);
      expect(
        q.options.filter((o) => o === tip.example),
        tip.id,
      ).toHaveLength(1);
      // Every wrong answer is another tip's real example, never invented.
      for (const [i, o] of q.options.entries()) {
        if (i === q.correct) continue;
        const owner = pool.find((p) => p.example === o);
        expect(owner, `${tip.id}: ${o}`).toBeDefined();
        expect(owner!.id).not.toBe(tip.id);
      }
      expect(q.explain).toBe(tip.text);
      expect(q.promptArgs).toEqual({ task: tip.title });
    }
  });

  it('task questions: four unique titles, exactly the tip title is right, for EVERY tip', () => {
    const rng = mulberry32(seed);
    for (const tip of pool) {
      const q = taskQuestion(tip, pool, rng);
      expect(q.options, tip.id).toHaveLength(4);
      expect(new Set(q.options).size, tip.id).toBe(4);
      expect(q.options[q.correct], tip.id).toBe(tip.title);
      for (const [i, o] of q.options.entries()) {
        if (i !== q.correct) {
          expect(
            TIPS.some((t) => t.title === o && t.id !== tip.id),
            o,
          ).toBe(true);
        }
      }
      expect(q.promptArgs).toEqual({ command: tip.example });
    }
  });

  it('no wrong option reads as the right one (none contains another)', () => {
    const rng = mulberry32(seed);
    for (const tip of pool) {
      for (const q of [commandQuestion(tip, pool, rng), taskQuestion(tip, pool, rng)]) {
        for (const a of q.options) {
          for (const b of q.options) {
            if (a !== b) {
              expect(a.toLowerCase().includes(b.toLowerCase()), `${a} / ${b}`).toBe(false);
            }
          }
        }
      }
    }
  });
});

describe('distractors come from the same category when it has enough tips', () => {
  it.each(['git', 'intellij'] as const)('%s items are mixed only with the same category', (cat) => {
    const same = pool.filter((t) => t.category === cat);
    expect(same.length).toBeGreaterThanOrEqual(4);
    for (const tip of same) {
      const q = commandQuestion(tip, pool, mulberry32(5));
      for (const o of q.options) {
        expect(pool.find((p) => p.example === o)!.category, `${tip.id}: ${o}`).toBe(cat);
      }
    }
  });
});

describe('drills', () => {
  it('draw ten distinct tips, deterministically per seed', () => {
    for (const make of [commandDrill, taskDrill]) {
      const a = make(mulberry32(8));
      expect(a).toHaveLength(DRILL_COUNT);
      expect(new Set(a.map((q) => q.id)).size).toBe(DRILL_COUNT);
      expect(a).toEqual(make(mulberry32(8)));
      expect(a.map((q) => q.id)).not.toEqual(make(mulberry32(9)).map((q) => q.id));
    }
  });

  it('copes with few tips and none', () => {
    expect(commandDrill(mulberry32(1), TIPS.slice(0, 10), 10).length).toBeLessThanOrEqual(10);
    expect(commandDrill(mulberry32(1), [])).toEqual([]);
  });

  it('are registered as practice modes with translated text', () => {
    expect(COMMAND_MODES.map((m) => m.id)).toEqual(['commands', 'tasks']);
    const strings = COMMAND_MODES.flatMap((m) => [
      m.title,
      m.summary,
      m.empty.title,
      m.empty.description,
    ]);
    const prompts = [commandDrill(mulberry32(1))[0]!.prompt, taskDrill(mulberry32(1))[0]!.prompt];
    expect(missingTranslations([...strings, ...prompts])).toEqual([]);
    const ctx = { paths: [], completed: new Set<string>(), missed: {}, rng: mulberry32(1) };
    for (const m of COMMAND_MODES) expect(m.build(ctx)).toHaveLength(DRILL_COUNT);
  });

  it('every generated topic label, explanation and task title is translated', () => {
    const qs = [...commandDrill(mulberry32(1), TIPS, 999), ...taskDrill(mulberry32(1), TIPS, 999)];
    const commands = new Set(pool.map((t) => t.example));
    const strings = qs
      .flatMap((q) => [q.topic, q.explain, ...Object.values(q.promptArgs ?? {}), ...q.options])
      .filter((s) => !commands.has(s)); // commands stay as typed
    expect(missingTranslations(strings)).toEqual([]);
  });
});
