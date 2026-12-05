export type QuoteTag =
  'philosophy' | 'life' | 'leadership' | 'engineering' | 'learning' | 'humor' | 'proverb';

/**
 * One line to think about. The text is bundled data, not interface text, so both languages are
 * stored right here: `en` is the original (or the English form of a proverb), `vi` its Vietnamese
 * translation. `by` is the author only when the attribution is well documented.
 */
export interface Quote {
  id: string;
  en: string;
  vi: string;
  by?: string;
  tag: QuoteTag;
}

export const QUOTE_TAG_LABELS: Record<QuoteTag, string> = {
  philosophy: 'Philosophy',
  life: 'Life',
  leadership: 'Leadership',
  engineering: 'Engineering',
  learning: 'Learning and mastery',
  humor: 'Humour',
  proverb: 'Proverbs',
};

/** Helper so data files stay compact: q('id', 'English', 'Tiếng Việt', 'tag', 'Author?'). */
export function q(id: string, en: string, vi: string, tag: QuoteTag, by?: string): Quote {
  return by === undefined ? { id, en, vi, tag } : { id, en, vi, tag, by };
}
