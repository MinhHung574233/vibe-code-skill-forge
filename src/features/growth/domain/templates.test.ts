import { describe, expect, it } from 'vitest';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { VI } from '@/i18n/vi';
import { growthCore } from '@/i18n/vi/growthCore';
import { TEMPLATE_GROUPS, TEMPLATES, templateById } from './templates';

/** Fill-in placeholders such as [name]; the check-box marker "[ ]" does not count. */
const fillIns = (text: string): number => (text.match(/\[[^\][\s][^\][\n]*\]/g) ?? []).length;
const checkBoxes = (text: string): number => (text.match(/- \[ \]/g) ?? []).length;
const lineCount = (text: string): number => text.split('\n').length;

describe('templates library', () => {
  it('has at least 14 templates with unique ids', () => {
    expect(TEMPLATES.length).toBeGreaterThanOrEqual(14);
    expect(new Set(TEMPLATES.map((x) => x.id)).size).toBe(TEMPLATES.length);
  });

  it('covers the three groups, each with at least five templates', () => {
    expect([...TEMPLATE_GROUPS]).toEqual(['Architecture', 'Management', 'Delivery']);
    for (const group of TEMPLATE_GROUPS) {
      expect(TEMPLATES.filter((x) => x.group === group).length, group).toBeGreaterThanOrEqual(5);
    }
    for (const x of TEMPLATES) expect(TEMPLATE_GROUPS, x.id).toContain(x.group);
  });

  it('has the templates the plan asks for', () => {
    const ids = TEMPLATES.map((x) => x.id);
    for (const id of [
      'design-doc',
      'adr',
      'c4-checklist',
      'nfr-checklist',
      'prr-checklist',
      'system-design-interview',
      'one-on-one',
      'sbi-feedback',
      'performance-review',
      'onboarding-30-60-90',
      'interview-scorecard',
      'promotion-case',
      'postmortem',
      'incident-update',
      'stakeholder-update',
      'retrospective',
      'code-review-checklist',
      'meeting-agenda',
    ]) {
      expect(ids, id).toContain(id);
    }
  });

  it('finds a template by id', () => {
    expect(templateById('adr')?.title).toBe('Architecture decision record (ADR)');
    expect(templateById('nope')).toBeUndefined();
  });

  it('has real text, a body of 15 to 60 lines and [placeholders] to fill in', () => {
    for (const x of TEMPLATES) {
      expect(x.title.length, x.id).toBeGreaterThan(3);
      expect(x.summary.length, x.id).toBeGreaterThan(30);
      expect(x.whenToUse.length, x.id).toBeGreaterThan(30);
      expect(lineCount(x.body), x.id).toBeGreaterThanOrEqual(15);
      expect(lineCount(x.body), x.id).toBeLessThanOrEqual(60);
      expect(fillIns(x.body), x.id).toBeGreaterThanOrEqual(5);
      expect(x.body.includes('\t'), x.id).toBe(false);
    }
  });

  it('has a Vietnamese translation for every string', () => {
    const strings = [
      ...TEMPLATE_GROUPS,
      ...TEMPLATES.flatMap((x) => [x.title, x.summary, x.whenToUse, x.body]),
    ];
    expect(missingTranslations(strings)).toEqual([]);
    expect(placeholderMismatches(strings)).toEqual([]);
  });

  it('keeps every [placeholder], line and check box in the Vietnamese body', () => {
    for (const x of TEMPLATES) {
      const vi = VI[x.body] ?? '';
      expect(vi, x.id).not.toBe(x.body);
      expect(fillIns(vi), x.id).toBe(fillIns(x.body));
      expect(lineCount(vi), x.id).toBe(lineCount(x.body));
      expect(checkBoxes(vi), x.id).toBe(checkBoxes(x.body));
    }
  });

  it('defines every template string in the growthCore dictionary, with no empty values', () => {
    for (const x of TEMPLATES) {
      for (const text of [x.title, x.summary, x.whenToUse, x.body]) {
        expect(growthCore[text]?.trim() ?? '', text).not.toBe('');
      }
    }
  });
});
