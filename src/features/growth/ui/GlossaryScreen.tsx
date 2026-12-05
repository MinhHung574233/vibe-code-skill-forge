import { useMemo, useState } from 'react';
import { Chip } from '@/components/Chip';
import { TextField } from '@/components/FormField';
import { Screen } from '@/components/Screen';
import { Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { useLanguage } from '@/i18n/react';
import {
  filterGlossary,
  GLOSSARY_GROUPS,
  type GlossaryGroupId,
  type Term,
} from '../domain/glossary';

/** Rows drawn at first and per "show more": keeps ~300 terms light on a phone. */
const PAGE = 60;

function countLabel(n: number): string {
  return n === 1 ? t('{n} term', { n }) : t('{n} terms', { n });
}

function TermDetails({ term, vietnamese }: { term: Term; vietnamese: boolean }) {
  const label = 'type-footnote font-medium uppercase tracking-wide text-muted';
  const english = (
    <div className="space-y-2">
      <p className={label}>{t('In English')}</p>
      <p className="break-words type-subhead">{term.definition}</p>
      <p className="break-words type-subhead text-muted">{term.example}</p>
    </div>
  );
  return (
    <div className="space-y-3 px-4 pb-4">
      <p className="break-words type-subhead">
        <span className="font-medium">{t('Vietnamese')}: </span>
        {term.vi}
      </p>
      {vietnamese ? (
        <>
          <div className="space-y-2">
            <p className={label}>{t('Definition')}</p>
            <p className="break-words type-subhead">{t(term.definition)}</p>
            <p className={label}>{t('Example')}</p>
            <p className="break-words type-subhead text-muted">{t(term.example)}</p>
          </div>
          {english}
        </>
      ) : (
        <div className="space-y-2">
          <p className={label}>{t('Definition')}</p>
          <p className="break-words type-subhead">{term.definition}</p>
          <p className={label}>{t('Example')}</p>
          <p className="break-words type-subhead text-muted">{term.example}</p>
        </div>
      )}
    </div>
  );
}

/** Career Growth glossary, mounted at `practice/growth/glossary`. */
export function GlossaryScreen() {
  const vietnamese = useLanguage() === 'vi';
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<GlossaryGroupId | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);

  const list = useMemo(() => filterGlossary(query, group), [query, group]);
  const shown = list.slice(0, limit);

  return (
    <Screen title={t('Glossary')} back={{ to: '/practice/growth', label: t('Career Growth') }}>
      <TextField
        label={t('Search')}
        type="search"
        value={query}
        placeholder={t('English or Vietnamese')}
        onChange={(event) => {
          setQuery(event.target.value);
          setLimit(PAGE);
        }}
      />
      <div role="group" aria-label={t('Glossary groups')} className="mt-3 flex flex-wrap gap-2">
        <Chip
          selected={group === null}
          onClick={() => {
            setGroup(null);
            setLimit(PAGE);
          }}
        >
          {t('All')}
        </Chip>
        {GLOSSARY_GROUPS.map((g) => (
          <Chip
            key={g.id}
            selected={group === g.id}
            onClick={() => {
              setGroup(group === g.id ? null : g.id);
              setLimit(PAGE);
            }}
          >
            {t(g.label)}
          </Chip>
        ))}
      </div>

      {list.length === 0 ? (
        <Section footer={t('Try a different word, or choose All.')}>
          <p role="status" className="px-4 py-6 text-center type-body text-muted">
            {t('No terms match your search.')}
          </p>
        </Section>
      ) : (
        <Section footer={countLabel(list.length)}>
          {shown.map((term) => {
            const open = openId === term.id;
            return (
              <div key={term.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : term.id)}
                  className="flex min-h-[56px] w-full items-center gap-3 px-4 py-2.5 text-left active:bg-accent-soft"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block break-words type-body">{term.term}</span>
                    <span className="block break-words type-subhead text-muted">{term.vi}</span>
                  </span>
                </button>
                {open && <TermDetails term={term} vietnamese={vietnamese} />}
              </div>
            );
          })}
          {list.length > shown.length && (
            <button
              type="button"
              onClick={() => setLimit(limit + PAGE)}
              className="flex min-h-11 w-full items-center justify-center px-4 py-2.5 type-body font-medium text-accent active:bg-accent-soft"
            >
              {t('Show {n} more terms', { n: Math.min(PAGE, list.length - shown.length) })}
            </button>
          )}
        </Section>
      )}
    </Screen>
  );
}
