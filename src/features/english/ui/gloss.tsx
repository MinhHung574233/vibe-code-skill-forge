import { useEffect, useState } from 'react';
import { loadDictionary, t, viEntry } from '@/i18n/core';
import { WORDS, type Word } from '../domain/vocabulary';

/**
 * The Vietnamese translation of a word's definition or example sentence. These live in the
 * Vietnamese dictionary keyed by the exact English text. They are shown only after the learner
 * has answered, in either UI language, and only when an entry exists: never English as a stand-in.
 */
export function definitionVi(word: Pick<Word, 'definition'>): string | undefined {
  return viEntry(word.definition);
}

export function exampleVi(word: Pick<Word, 'example'>): string | undefined {
  return viEntry(word.example);
}

/**
 * English-UI users never download the Vietnamese dictionary, so the English screens ask for it
 * on mount and re-render when it arrives. Call once near the top of a screen.
 */
export function useGlossReady(): void {
  const [, rerender] = useState(0);
  useEffect(() => {
    let alive = true;
    void loadDictionary().then(
      () => {
        if (alive) rerender((n) => n + 1);
      },
      () => undefined, // offline or blocked: the Vietnamese lines are simply not shown
    );
    return () => {
      alive = false;
    };
  }, []);
}

/** A labelled Vietnamese line; renders nothing when there is no text. */
export function GlossLine({ text, className }: { text: string | undefined; className?: string }) {
  if (!text) return null;
  return (
    <p className={className ?? 'type-subhead text-muted'}>
      <span className="font-medium text-text">{t('In Vietnamese: ')}</span>
      <span lang="vi">{text}</span>
    </p>
  );
}

const TERM_TO_VI = new Map<string, string>();
const VI_TO_TERM = new Map<string, string>();
for (const w of WORDS) {
  TERM_TO_VI.set(w.term.toLowerCase(), w.vi);
  if (!VI_TO_TERM.has(w.vi)) VI_TO_TERM.set(w.vi, w.term);
}

/** For an answer option shown after answering: the Vietnamese meaning of a term, or the term of a meaning. */
export function optionNote(option: string): { text: string; lang: 'vi' | 'en' } | undefined {
  const vi = TERM_TO_VI.get(option.toLowerCase());
  if (vi !== undefined) return { text: vi, lang: 'vi' };
  const term = VI_TO_TERM.get(option);
  return term === undefined ? undefined : { text: term, lang: 'en' };
}
