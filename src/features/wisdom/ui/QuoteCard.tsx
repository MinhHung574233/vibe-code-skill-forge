import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { toLocalDate } from '@/core/time/localDate';
import { useNow } from '@/hooks/useNow';
import { getLanguage, t } from '@/i18n/core';
import { nextQuote, quoteOfTheDay } from '../data/pick';
import { QUOTES, QUOTE_TAG_LABELS, type Quote } from '../data/quotes';

/** One quote, in both languages: the interface language first, the other one under it. */
export function QuoteText({ quote }: { quote: Quote }) {
  const vietnamese = getLanguage() === 'vi';
  const first = vietnamese ? quote.vi : quote.en;
  const second = vietnamese ? quote.en : quote.vi;
  return (
    <figure>
      <blockquote>
        <p className="type-title-3" lang={vietnamese ? 'vi' : 'en'}>
          “{first}”
        </p>
        <p className="mt-2 type-body text-muted" lang={vietnamese ? 'en' : 'vi'}>
          {second}
        </p>
      </blockquote>
      <figcaption className="mt-2 type-footnote text-muted">
        {quote.by ? `${quote.by} · ` : ''}
        {t(QUOTE_TAG_LABELS[quote.tag])}
      </figcaption>
    </figure>
  );
}

/**
 * Home card: today's thought, and a button for another one (random, never one of the last few).
 * The first one is fixed per day so it is the same all day; every press then picks a new one.
 */
export function QuoteCard() {
  const today = toLocalDate(useNow());
  const [shown, setShown] = useState<Quote[]>([]);
  const quote = shown[shown.length - 1] ?? quoteOfTheDay(today, QUOTES);
  if (!quote) return null;

  const another = () => {
    const recent = (shown.length === 0 ? [quote] : shown).map((x) => x.id);
    const next = nextQuote(QUOTES, recent);
    if (next) setShown((list) => [...(list.length === 0 ? [quote] : list), next].slice(-60));
  };

  return (
    <Card role="region" aria-labelledby="thought-heading">
      <p
        id="thought-heading"
        className="type-footnote font-medium uppercase tracking-wide text-muted"
      >
        {t('Thought for today')}
      </p>
      <div className="mt-2" aria-live="polite">
        <QuoteText quote={quote} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm" onClick={another}>
          {t('Another thought')}
        </Button>
        <Link
          to="/wisdom"
          className="inline-flex min-h-[44px] items-center px-2 type-callout text-accent"
        >
          {t('Browse {n} thoughts', { n: QUOTES.length })}
        </Link>
      </div>
    </Card>
  );
}
