import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { nextQuote } from '../data/pick';
import { QUOTES, QUOTE_TAG_LABELS, type Quote, type QuoteTag } from '../data/quotes';
import { QuoteText } from './QuoteCard';

const TAGS = Object.keys(QUOTE_TAG_LABELS) as QuoteTag[];
const PAGE = 30;

/** All thoughts: a big "another one" button, filters by theme, and the full list. */
export function WisdomScreen() {
  const [tag, setTag] = useState<QuoteTag | null>(null);
  const [shown, setShown] = useState<Quote[]>([]);
  const [limit, setLimit] = useState(PAGE);

  const list = useMemo(() => (tag ? QUOTES.filter((x) => x.tag === tag) : QUOTES), [tag]);
  const current = shown[shown.length - 1];

  const another = () => {
    const next = nextQuote(
      QUOTES,
      shown.map((x) => x.id),
      Math.random,
      tag,
    );
    if (next) setShown((s) => [...s, next].slice(-60));
  };
  const choose = (next: QuoteTag | null) => {
    setTag(next);
    setLimit(PAGE);
    setShown([]);
  };

  return (
    <Screen title={t('Thoughts')} back={{ to: '/', label: t('Home') }}>
      <Card>
        {current ? (
          <div aria-live="polite">
            <QuoteText quote={current} />
          </div>
        ) : (
          <p className="type-body text-muted">
            {t('Press the button for a thought. Every press gives a new one.')}
          </p>
        )}
        <div className="mt-3">
          <Button fullWidth onClick={another}>
            {t('Another thought')}
          </Button>
        </div>
      </Card>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('Theme')}>
        <Chip selected={tag === null} onClick={() => choose(null)}>
          {t('All')}
        </Chip>
        {TAGS.map((x) => (
          <Chip key={x} selected={tag === x} onClick={() => choose(tag === x ? null : x)}>
            {t(QUOTE_TAG_LABELS[x])}
          </Chip>
        ))}
      </div>

      <p className="mt-3 px-1 type-footnote text-muted">{t('{n} thoughts', { n: list.length })}</p>
      <ul className="mt-2 space-y-2">
        {list.slice(0, limit).map((quote) => (
          <li key={quote.id}>
            <Card>
              <QuoteText quote={quote} />
            </Card>
          </li>
        ))}
      </ul>
      {limit < list.length && (
        <div className="mt-3">
          <Button fullWidth variant="secondary" onClick={() => setLimit((n) => n + PAGE)}>
            {t('Show more')}
          </Button>
        </div>
      )}
    </Screen>
  );
}
