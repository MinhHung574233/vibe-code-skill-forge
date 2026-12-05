import type { Quote, QuoteTag } from './types';

/** A small stable string hash (FNV-1a), so "quote of the day" is the same all day on every device. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Today's quote: one per local date (YYYY-MM-DD), the same whenever you open the app that day. */
export function quoteOfTheDay(date: string, quotes: readonly Quote[]): Quote | undefined {
  if (quotes.length === 0) return undefined;
  return quotes[hash(`sf-wisdom:${date}`) % quotes.length];
}

/** How many of the most recent quotes a refresh avoids repeating (capped to half the pool). */
export const NO_REPEAT = 25;

/**
 * A new random quote that is not one of the `recent` ones (ids), optionally within one tag. When
 * the pool is small the avoid-list shrinks so a refresh always returns something different from
 * the current one whenever there is more than one quote.
 */
export function nextQuote(
  quotes: readonly Quote[],
  recent: readonly string[],
  random: () => number = Math.random,
  tag?: QuoteTag | null,
): Quote | undefined {
  const pool = tag ? quotes.filter((x) => x.tag === tag) : quotes;
  if (pool.length === 0) return undefined;
  if (pool.length === 1) return pool[0];
  const avoid = new Set(recent.slice(-Math.min(NO_REPEAT, Math.floor(pool.length / 2))));
  const fresh = pool.filter((x) => !avoid.has(x.id));
  const from = fresh.length > 0 ? fresh : pool.filter((x) => x.id !== recent[recent.length - 1]);
  return from[Math.floor(random() * from.length)];
}
