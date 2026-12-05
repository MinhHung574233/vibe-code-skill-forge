import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Route, Routes } from 'react-router';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { toLocalDate } from '@/core/time/localDate';
import { t } from '@/i18n/core';
import { loadTestHistory, saveTestResult } from '../data/testHistory';
import {
  buildEnglishTest,
  estimateLevel,
  skillBreakdown,
  weakestSkill,
  type Skill,
} from '../domain/englishTest';
import type { ExerciseQuestion } from '../domain/exercise';
import { buildGrammarSet } from '../domain/grammar';
import { buildReadingTest } from '../domain/reading';
import { buildUsageMix } from '../domain/usage';
import { WORDS } from '../domain/vocabulary';
import { ExerciseRunner } from './ExerciseRunner';

const BACK = () => ({ to: '/practice/english', label: t('English') });

function skillLabel(skill: Skill): string {
  switch (skill) {
    case 'Vocabulary':
      return t('Vocabulary');
    case 'Word usage':
      return t('Word usage');
    case 'Grammar':
      return t('Grammar');
    case 'Reading':
      return t('Reading');
  }
}

function levelLabel(label: string): string {
  switch (label) {
    case 'Advanced':
      return t('Advanced');
    case 'Upper intermediate':
      return t('Upper intermediate');
    case 'Intermediate':
      return t('Intermediate');
    default:
      return t('Elementary');
  }
}

/** Where to practise next for a skill. */
function practiceLink(skill: Skill): { to: string; label: string } {
  switch (skill) {
    case 'Vocabulary':
      return { to: '/practice/english/review', label: t('Review words') };
    case 'Word usage':
      return { to: '/practice/english/collocations', label: t('Practise collocations') };
    case 'Grammar':
      return { to: '/practice/english/grammar', label: t('Practise grammar') };
    case 'Reading':
      return { to: '/practice/english/reading', label: t('Practise reading') };
  }
}

/** The result of a finished test: level estimate, a score per skill, and where to go next. */
function TestSummary({
  results,
  questions,
}: {
  results: readonly boolean[];
  questions: readonly ExerciseQuestion[];
}) {
  const correct = results.filter(Boolean).length;
  const level = estimateLevel(correct, questions.length);
  const scores = skillBreakdown(results, questions);
  const weakest = weakestSkill(scores);
  const saved = useRef(false);

  // Keep the result once, for the "recent results" list (a per-device convenience).
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    saveTestResult({
      date: toLocalDate(Date.now()),
      correct,
      total: questions.length,
      level: level.code,
    });
  }, [correct, questions.length, level.code]);

  const next = weakest && weakest !== 'Vocabulary' ? practiceLink(weakest) : null;
  return (
    <>
      <Card className="mt-3">
        <h2 className="type-title-2">
          {t('Estimated level: {level}', { level: `${level.code} · ${levelLabel(level.label)}` })}
        </h2>
        <p className="mt-1 type-footnote text-muted">
          {t(
            'This is a rough guide from one short test. Real exams measure more, so use it to see progress, not as a certificate.',
          )}
        </p>
      </Card>
      <section aria-labelledby="skills-title" className="mt-3">
        <h2 id="skills-title" className="px-1 type-headline">
          {t('By skill')}
        </h2>
        <ul className="mt-2 space-y-2">
          {scores.map((s) => (
            <li key={s.skill}>
              <Card>
                <p className="type-body">
                  <span className="font-medium">{skillLabel(s.skill)}</span>
                  {': '}
                  {t('{score} of {total} correct', { score: s.correct, total: s.total })}
                </p>
              </Card>
            </li>
          ))}
        </ul>
        {next && weakest && (
          <p className="mt-3 px-1 type-body">
            {t('Your weakest skill this time: {skill}.', { skill: skillLabel(weakest) })}{' '}
            <Link to={next.to} className="font-medium text-accent underline">
              {next.label}
            </Link>
          </p>
        )}
      </section>
    </>
  );
}

function TestIntro() {
  const history = useMemo(() => loadTestHistory(), []);
  return (
    <Screen title={t('English test')} back={BACK()}>
      <Card>
        <h2 className="type-title-2">{t('A mixed test in four parts')}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 type-body">
          <li>{t('10 vocabulary questions')}</li>
          <li>{t('8 word usage questions: synonyms, word forms, collocations')}</li>
          <li>{t('8 grammar questions')}</li>
          <li>{t('A short text with 4 reading questions')}</li>
        </ul>
        <p className="mt-2 type-subhead text-muted">
          {t(
            'No clock. After each answer you see why, in English and Vietnamese. At the end you get a level estimate and a score for each skill.',
          )}
        </p>
        <div className="mt-4">
          <Link
            to="run"
            className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:scale-[0.98] active:opacity-80"
          >
            {t('Start the test')}
          </Link>
        </div>
      </Card>
      {history.length > 0 && (
        <section aria-labelledby="history-title" className="mt-4">
          <h2 id="history-title" className="px-1 type-headline">
            {t('Recent results')}
          </h2>
          <ul className="mt-2 space-y-2">
            {history.map((r, i) => (
              <li key={`${r.date}-${i}`}>
                <Card>
                  <p className="type-body">
                    {r.date} ·{' '}
                    {t('{score} of {total} correct', { score: r.correct, total: r.total })} ·{' '}
                    {r.level}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Screen>
  );
}

function TestRun() {
  const [parts] = useState(() => ({
    grammar: (n: number, random: () => number) => buildGrammarSet(n, random),
    usage: (n: number, random: () => number) => buildUsageMix(n, random),
    reading: (random: () => number) => buildReadingTest(random),
  }));
  return (
    <ExerciseRunner
      mode="test"
      title={t('English test')}
      back={{ to: '/practice/english/test', label: t('English test') }}
      build={() => buildEnglishTest(WORDS, parts)}
      summary={(results, questions) => <TestSummary results={results} questions={questions} />}
    />
  );
}

/** The mixed English test, mounted at `practice/english/test/*`. */
export function TestScreen() {
  return (
    <Routes>
      <Route index element={<TestIntro />} />
      <Route path="run" element={<TestRun />} />
    </Routes>
  );
}
