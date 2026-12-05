import { describe, expect, it } from 'vitest';
import { viEntry } from '@/i18n/core';
import { missingTranslations, placeholderMismatches } from '@/i18n/testing';
import { filterGlossary, foldText, GLOSSARY, GLOSSARY_GROUPS } from './glossary';

describe('glossary content', () => {
  it('has at least 260 terms in at least six groups, each well stocked', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(260);
    expect(GLOSSARY_GROUPS.length).toBeGreaterThanOrEqual(6);
    for (const group of GLOSSARY_GROUPS) {
      const n = GLOSSARY.filter((t) => t.group === group.id).length;
      expect(n, group.id).toBeGreaterThanOrEqual(35);
      expect(n, group.id).toBeLessThanOrEqual(55);
    }
  });

  it('puts every term in a known group', () => {
    const groups = new Set(GLOSSARY_GROUPS.map((g) => g.id));
    for (const t of GLOSSARY) expect(groups.has(t.group), t.id).toBe(true);
  });

  it('has unique ids, terms and definitions', () => {
    expect(new Set(GLOSSARY.map((t) => t.id)).size).toBe(GLOSSARY.length);
    expect(new Set(GLOSSARY.map((t) => t.term.toLowerCase())).size).toBe(GLOSSARY.length);
    expect(new Set(GLOSSARY.map((t) => t.definition)).size).toBe(GLOSSARY.length);
    expect(new Set(GLOSSARY.map((t) => t.example)).size).toBe(GLOSSARY.length);
  });

  it('has complete fields', () => {
    for (const t of GLOSSARY) {
      expect(t.id, t.term).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(t.definition.length, t.id).toBeGreaterThan(20);
      expect(t.example.length, t.id).toBeGreaterThan(20);
      expect(t.vi.length, t.id).toBeGreaterThan(1);
    }
  });

  it('every example uses its term (or its stem)', () => {
    for (const t of GLOSSARY) {
      const stem = t.term.toLowerCase().slice(0, Math.max(4, t.term.length - 2));
      expect(t.example.toLowerCase(), `${t.id}: "${t.example}"`).toContain(stem);
    }
  });

  it('has a Vietnamese text for every definition, example and group label', () => {
    const strings = [
      ...GLOSSARY.flatMap((t) => [t.definition, t.example]),
      ...GLOSSARY_GROUPS.map((g) => g.label),
    ];
    expect(missingTranslations(strings)).toEqual([]);
    expect(placeholderMismatches(strings)).toEqual([]);
  });

  it('translates different definitions differently', () => {
    const translated = GLOSSARY.map((t) => viEntry(t.definition));
    expect(new Set(translated).size).toBe(GLOSSARY.length);
  });
});

describe('glossary search', () => {
  it('finds a term by English or Vietnamese name, ignoring case and diacritics', () => {
    expect(filterGlossary('idempot', null).map((t) => t.id)).toContain('idempotency');
    expect(filterGlossary('LŨY ĐẲNG', null).map((t) => t.id)).toContain('idempotency');
    expect(filterGlossary('luy dang', null).map((t) => t.id)).toContain('idempotency');
  });

  it('filters by group and returns everything for an empty query', () => {
    expect(filterGlossary('', null)).toHaveLength(GLOSSARY.length);
    const security = filterGlossary('', 'security');
    expect(security.length).toBeGreaterThan(30);
    expect(security.every((t) => t.group === 'security')).toBe(true);
    expect(filterGlossary('saga', 'security')).toEqual([]);
  });

  it('folds diacritics', () => {
    expect(foldText('Đường Đi Ở Việt')).toBe('duong di o viet');
  });
});
