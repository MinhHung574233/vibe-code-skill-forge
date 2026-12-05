import { afterEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import {
  COMPASS_SKILLS,
  GROUPS,
  LEAN_MARGIN,
  PATH_IDS,
  PREFERENCE_ITEMS,
  compassStrings,
  normaliseRating,
  recommend,
  scoreCompass,
  topGaps,
  type Choice,
} from './compass';

afterEach(() => setLanguagePreference('en'));

const all = (rating: number) => Object.fromEntries(COMPASS_SKILLS.map((s) => [s.id, rating]));
/** Answers every item towards one track. */
const prefsFor = (track: 'sa' | 'em' | 'mix'): Record<string, Choice> =>
  Object.fromEntries(
    PREFERENCE_ITEMS.map((item, i) => {
      if (track === 'mix')
        return [item.id, (i % 2 === 0 ? item.a : item.b).track === 'sa' ? 'a' : 'b'];
      return [item.id, item.a.track === track ? 'a' : 'b'];
    }),
  );

describe('compass data', () => {
  it('has about twenty skills in the four groups, with unique ids', () => {
    expect(COMPASS_SKILLS.length).toBeGreaterThanOrEqual(18);
    expect(COMPASS_SKILLS.length).toBeLessThanOrEqual(24);
    expect(new Set(COMPASS_SKILLS.map((s) => s.id)).size).toBe(COMPASS_SKILLS.length);
    for (const group of GROUPS) {
      expect(COMPASS_SKILLS.filter((s) => s.group === group).length).toBeGreaterThan(0);
    }
  });

  it('gives every skill weights 0..3 and at least one known path id', () => {
    for (const skill of COMPASS_SKILLS) {
      for (const w of [skill.weights.sa, skill.weights.em]) {
        expect(Number.isInteger(w) && w >= 0 && w <= 3).toBe(true);
      }
      expect(skill.weights.sa + skill.weights.em).toBeGreaterThan(0);
      expect(skill.paths.length).toBeGreaterThan(0);
      for (const id of skill.paths) expect(PATH_IDS).toContain(id);
    }
  });

  it('trains every path from at least one skill', () => {
    const used = new Set(COMPASS_SKILLS.flatMap((s) => s.paths));
    expect([...PATH_IDS].filter((id) => !used.has(id))).toEqual([]);
  });

  it('has ten preference items with two choices that lean to different tracks', () => {
    expect(PREFERENCE_ITEMS).toHaveLength(10);
    for (const item of PREFERENCE_ITEMS) expect(item.a.track).not.toBe(item.b.track);
    // balanced so that always picking "a" does not favour one track
    expect(PREFERENCE_ITEMS.filter((i) => i.a.track === 'sa')).toHaveLength(5);
  });

  it('has a Vietnamese entry for every label, description, scenario and summary', () => {
    expect(missingTranslations(compassStrings())).toEqual([]);
    setLanguagePreference('vi');
    const summary = scoreCompass(all(3), prefsFor('sa')).summary;
    expect(summary).toMatch(/Kiến trúc sư giải pháp/);
    expect(summary).not.toMatch(/\{\w+\}/);
    expect(placeholderMismatches(compassStrings())).toEqual([]);
  });
});

describe('scoreCompass', () => {
  it('maps all 1s to 0 and all 5s to 100', () => {
    expect(scoreCompass(all(1)).readiness).toEqual({ sa: 0, em: 0 });
    expect(scoreCompass(all(5)).readiness).toEqual({ sa: 100, em: 100 });
  });

  it('treats missing, invalid and out-of-range ratings safely', () => {
    expect(normaliseRating(undefined)).toBe(1);
    expect(normaliseRating(Number.NaN)).toBe(1);
    expect(normaliseRating(9)).toBe(5);
    expect(normaliseRating(-3)).toBe(1);
    expect(normaliseRating(3.6)).toBe(4);
    expect(scoreCompass({}).readiness).toEqual({ sa: 0, em: 0 });
  });

  it('never lowers readiness when a rating goes up', () => {
    let ratings: Record<string, number> = all(1);
    let last = scoreCompass(ratings).readiness;
    for (let round = 0; round < 4; round++) {
      for (const skill of COMPASS_SKILLS) {
        ratings = { ...ratings, [skill.id]: (ratings[skill.id] ?? 1) + 1 };
        const now = scoreCompass(ratings).readiness;
        expect(now.sa).toBeGreaterThanOrEqual(last.sa);
        expect(now.em).toBeGreaterThanOrEqual(last.em);
        last = now;
      }
    }
    expect(last).toEqual({ sa: 100, em: 100 });
  });

  it('raises only the tracks a skill counts for', () => {
    const base = all(1);
    const mentoring = scoreCompass({ ...base, mentoring: 5 }).readiness;
    expect(mentoring.sa).toBe(0); // mentoring has no weight for SA
    expect(mentoring.em).toBeGreaterThan(0);
    const dataModelling = scoreCompass({ ...base, 'data-modelling': 5 }).readiness;
    expect(dataModelling.em).toBe(0);
    expect(dataModelling.sa).toBeGreaterThan(0);
  });

  it('averages each group', () => {
    const ratings = { ...all(2), 'java-spring': 5, 'data-modelling': 5 };
    const technical = COMPASS_SKILLS.filter((s) => s.group === 'technical');
    const expected = (5 + 5 + (technical.length - 2) * 2) / technical.length;
    expect(scoreCompass(ratings).groups.technical).toBeCloseTo(expected, 1);
    expect(scoreCompass(ratings).groups.core).toBe(2);
  });

  it('leans to the track the answers and skills point at', () => {
    const architect = { ...all(2), 'system-design': 5, 'cloud-infra': 5, 'data-modelling': 5 };
    const manager = { ...all(2), mentoring: 5, feedback: 5, hiring: 5, conflict: 5 };
    expect(scoreCompass(architect, prefsFor('sa')).lean).toBe('sa');
    expect(scoreCompass(manager, prefsFor('em')).lean).toBe('em');
  });

  it('lets preferences outweigh skills, and skills decide when nothing is answered', () => {
    const architect = { ...all(2), 'system-design': 5, 'cloud-infra': 5, 'data-modelling': 5 };
    expect(scoreCompass(architect, prefsFor('em')).lean).toBe('em');
    expect(scoreCompass(architect, {}).lean).toBe('sa');
    expect(scoreCompass(all(3), {}).lean).toBe('both');
  });

  it('says both when the combined score is inside the margin', () => {
    const mixed = scoreCompass(all(3), prefsFor('mix'));
    expect(Math.abs(mixed.leanScore)).toBeLessThan(LEAN_MARGIN);
    expect(mixed.lean).toBe('both');
    expect(mixed.summary).toMatch(/mirror, not a verdict/);
  });

  it('switches from both to a track exactly at the margin', () => {
    // Flat skills, so only the answers count: 6 of 10 to SA is 20 * 0.6 = 12, exactly the margin.
    const towards = (track: 'sa' | 'em', index: number): Choice =>
      PREFERENCE_ITEMS[index]!.a.track === track ? 'a' : 'b';
    const answers = (saCount: number) =>
      Object.fromEntries(
        PREFERENCE_ITEMS.map((item, i) => [item.id, towards(i < saCount ? 'sa' : 'em', i)]),
      );
    const six = scoreCompass(all(3), answers(6));
    expect(six.preferences).toMatchObject({ sa: 6, em: 4 });
    expect(six.leanScore).toBe(LEAN_MARGIN);
    expect(six.lean).toBe('sa');
    const five = scoreCompass(all(3), answers(5));
    expect(five.preferences).toMatchObject({ sa: 5, em: 5 });
    expect(five.lean).toBe('both');
    expect(scoreCompass(all(3), answers(4)).lean).toBe('em');
  });

  it('counts only the answers it understands', () => {
    const result = scoreCompass(all(3), { afternoon: 'a', incident: 'z' as Choice, nope: 'a' });
    expect(result.preferences.answered).toBe(1);
  });
});

describe('gaps and recommendations', () => {
  it('returns the five biggest gaps for each track, biggest first', () => {
    const result = scoreCompass(all(2));
    for (const track of ['sa', 'em'] as const) {
      const gaps = result.gaps[track];
      expect(gaps).toHaveLength(5);
      for (let i = 1; i < gaps.length; i++) {
        expect(gaps[i - 1]!.gap).toBeGreaterThanOrEqual(gaps[i]!.gap);
      }
      for (const g of gaps) expect(g.gap).toBe(g.weight * (5 - g.rating));
    }
  });

  it('orders by weight x (5 - rating), not by rating alone', () => {
    const ratings = { ...all(5), 'java-spring': 1, 'system-design': 3 }; // java: 1*4, design: 3*2
    const gaps = topGaps('sa', ratings);
    expect(gaps.map((g) => g.skillId)).toEqual(['system-design', 'java-spring']);
    expect(gaps.map((g) => g.gap)).toEqual([6, 4]);
  });

  it('breaks ties by weight, then by skill order, and drops skills rated 5 or off-track', () => {
    const ratings = { ...all(5), delegation: 2, meetings: 1 }; // em: 3*3=9 vs 2*4=8
    expect(topGaps('em', ratings).map((g) => g.skillId)).toEqual(['delegation', 'meetings']);
    expect(topGaps('sa', { ...all(5), mentoring: 1 })).toEqual([]);
    expect(scoreCompass(all(5)).gaps).toEqual({ sa: [], em: [] });
  });

  it('recommends the paths of the biggest gaps first, plus relevant tools', () => {
    const ratings = { ...all(5), 'cloud-infra': 1, 'design-docs': 4 };
    const rec = scoreCompass(ratings).recommendations.sa;
    expect(rec.paths[0]).toBe('sa-platform');
    expect(rec.paths).toContain('sa-communication');
    expect(rec.tools).toEqual(['glossary', 'templates']);
    for (const id of rec.paths) expect(PATH_IDS).toContain(id);
  });

  it('recommends nothing when there are no gaps', () => {
    expect(recommend([])).toEqual({ paths: [], tools: [] });
  });
});
