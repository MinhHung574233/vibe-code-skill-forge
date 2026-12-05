import { useMemo } from 'react';
import { Link } from 'react-router';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { StatTile } from '@/components/StatTile';
import { toLocalDate } from '@/core/time/localDate';
import { t } from '@/i18n/core';
import { useNow } from '@/hooks/useNow';
import { loadRecords, type PracticeRecords } from '../data/practiceRecords';
import { weakWords, type PracticeMode } from '../domain/practice';
import { buildQueue, vocabStats } from '../domain/srs';
import { WORDS } from '../domain/vocabulary';
import { speechAvailable } from './speech';
import { NEW_WORDS_PER_DAY, useNewWordsToday, useVocabProgress } from './useEnglish';

interface ModeRow {
  mode: PracticeMode;
  title: string;
  subtitle: string;
  icon: 'code' | 'note' | 'activity' | 'refresh' | 'bolt' | 'target';
}

/** Best score of a mode, if it has been played on this device. */
function bestLine(records: PracticeRecords, mode: string): string | null {
  const r = records[mode];
  if (!r || r.bestTotal === 0) return null;
  return t('Best: {correct} of {total}', { correct: r.bestCorrect, total: r.bestTotal });
}

export function EnglishHome() {
  const now = useNow();
  const progress = useVocabProgress();
  const newToday = useNewWordsToday(toLocalDate(now));

  const view = useMemo(() => {
    if (!progress || newToday === undefined) return null;
    const stats = vocabStats(WORDS, progress, now);
    const queue = buildQueue(WORDS, progress, { now, newPerDay: NEW_WORDS_PER_DAY, newToday });
    return {
      stats,
      queue,
      due: queue.filter((q) => q.progress).length,
      weak: weakWords(WORDS, progress).length,
    };
  }, [progress, newToday, now]);
  // Read once per visit: it is a per-device convenience kept in localStorage.
  const records = useMemo(() => loadRecords(), []);
  const speech = speechAvailable();

  const modes: ModeRow[] = [
    {
      mode: 'cloze',
      title: t('Fill the blank'),
      subtitle: t('Pick the missing word in an example sentence.'),
      icon: 'code',
    },
    {
      mode: 'spelling',
      title: t('Spelling'),
      subtitle: t('Read the meaning, then type the term.'),
      icon: 'note',
    },
    ...(speech
      ? [
          {
            mode: 'listening' as const,
            title: t('Listening'),
            subtitle: t('Hear a word, then pick it.'),
            icon: 'activity' as const,
          },
        ]
      : []),
    {
      mode: 'match',
      title: t('Meaning match'),
      subtitle: t('English to Vietnamese and back.'),
      icon: 'refresh',
    },
    {
      mode: 'speed',
      title: t('Speed round'),
      subtitle: t('20 mixed questions. Right answers move on by themselves.'),
      icon: 'bolt',
    },
    {
      mode: 'weak',
      title: t('Weak words'),
      subtitle:
        view && view.weak === 0
          ? t('Opens after you forget or find a word hard in a review.')
          : t('Practise the words you forget most.'),
      icon: 'target',
    },
  ];
  const skills: {
    to: string;
    record: string;
    title: string;
    subtitle: string;
    icon: ModeRow['icon'] | 'book' | 'search';
  }[] = [
    {
      to: 'test',
      record: 'test',
      title: t('English test'),
      subtitle: t('A mixed test of words, grammar and reading, with a level estimate.'),
      icon: 'target',
    },
    {
      to: 'grammar',
      record: 'grammar',
      title: t('Grammar'),
      subtitle: t('Articles, tenses, prepositions and more, in workplace sentences.'),
      icon: 'note',
    },
    {
      to: 'reading',
      record: 'reading',
      title: t('Reading'),
      subtitle: t('Short texts from real work, each with comprehension questions.'),
      icon: 'book',
    },
    {
      to: 'synonyms',
      record: 'synonyms',
      title: t('Synonyms and opposites'),
      subtitle: t('Pick the word that means the same, or the opposite.'),
      icon: 'refresh',
    },
    {
      to: 'word-forms',
      record: 'word-forms',
      title: t('Word forms'),
      subtitle: t('Noun, verb, adjective: choose the right form for the sentence.'),
      icon: 'code',
    },
    {
      to: 'collocations',
      record: 'collocations',
      title: t('Collocations'),
      subtitle: t('Which verb goes with which noun: make, take, run, raise.'),
      icon: 'bolt',
    },
    {
      to: 'odd-one-out',
      record: 'odd-one-out',
      title: t('Odd one out'),
      subtitle: t('Find the word that does not belong in the group.'),
      icon: 'search',
    },
  ];
  const queueSize = view?.queue.length ?? 0;
  const startClass =
    'inline-flex min-h-[50px] w-full items-center justify-center rounded-xl px-5 type-headline active:scale-[0.98] active:opacity-80';

  return (
    <Screen title={t('English')} back={{ to: '/practice', label: t('Practice') }}>
      <Card aria-labelledby="eng-today" role="region">
        <h2 id="eng-today" className="type-title-2">
          {t('Today')}
        </h2>
        {view && (
          <p className="mt-1 type-subhead text-muted">
            {queueSize === 0
              ? t('You are all caught up. Come back when more cards are due.')
              : queueSize - view.due === 1
                ? t('{due} to review, {n} new word.', { due: view.due, n: queueSize - view.due })
                : t('{due} to review, {n} new words.', { due: view.due, n: queueSize - view.due })}
          </p>
        )}
        {view && queueSize === 0 && (
          <p className="mt-1 type-subhead text-muted">
            {view.weak === 0
              ? t('Keep your memory sharp with a quick round.')
              : view.weak === 1
                ? t('Strengthen the {n} word you find hard.', { n: view.weak })
                : t('Strengthen the {n} words you find hard.', { n: view.weak })}
          </p>
        )}
        {view && view.stats.seen === 0 && (
          <p className="mt-1 type-subhead text-muted">
            {t('New here? Learn today’s words first, then try the practice modes below.')}
          </p>
        )}
        <div className="mt-4">
          {!view ? null : queueSize > 0 ? (
            <Link to="review" className={`${startClass} bg-accent text-on-accent`}>
              {t('Start review')}
            </Link>
          ) : view.weak > 0 ? (
            <Link to="weak" className={`${startClass} bg-accent text-on-accent`}>
              {t('Practise weak words')}
            </Link>
          ) : (
            <Link to="speed" className={`${startClass} bg-accent text-on-accent`}>
              {t('Play a speed round')}
            </Link>
          )}
        </div>
      </Card>

      {view && (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <StatTile
              label={t('Learned')}
              value={String(view.stats.learned)}
              hint={t('recalled 3 times')}
              icon="check"
            />
            <StatTile
              label={t('Seen')}
              value={`${view.stats.seen}/${view.stats.total}`}
              icon="book"
            />
          </div>
          <Card className="mt-3">
            <p className="type-subhead text-muted">{t('Toward 100 learned words')}</p>
            <div className="mt-2">
              <ProgressBar
                value={Math.min(1, view.stats.learned / 100)}
                label={t('{n} of 100 learned words', { n: view.stats.learned })}
              />
            </div>
          </Card>
        </>
      )}

      <Section
        title={t('Practice modes')}
        footer={
          speech
            ? t('Practice modes never change your review schedule.')
            : t(
                'Listening is hidden because this device cannot speak words aloud. Practice modes never change your review schedule.',
              )
        }
      >
        {modes.map((row) => (
          <ListRow
            key={row.mode}
            title={row.title}
            subtitle={[row.subtitle, bestLine(records, row.mode)].filter(Boolean).join(' · ')}
            icon={row.icon}
            to={row.mode}
          />
        ))}
      </Section>

      <Section
        title={t('Tests and skills')}
        footer={t(
          'Each answer is explained in English and Vietnamese. None of this changes your review schedule.',
        )}
      >
        {skills.map((row) => (
          <ListRow
            key={row.to}
            title={row.title}
            subtitle={[row.subtitle, bestLine(records, row.record)].filter(Boolean).join(' · ')}
            icon={row.icon}
            to={row.to}
          />
        ))}
      </Section>

      <Section
        title={t('Words')}
        footer={t(
          'A word counts as learned after you recall it three times in a row over several days. New words per day: 10.',
        )}
      >
        <ListRow
          title={t('Quick quiz')}
          subtitle={t('10 questions: match the definition to the term. Practice only.')}
          icon="target"
          to="quiz"
        />
        <ListRow
          title={t('Browse all words')}
          subtitle={t('{n} IT terms with definitions, examples and Vietnamese', {
            n: WORDS.length,
          })}
          icon="search"
          to="words"
        />
      </Section>
    </Screen>
  );
}
