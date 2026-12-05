import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { t, viEntry } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { recordRun, type RecordOutcome } from '../data/practiceRecords';
import type { ExerciseQuestion } from '../domain/exercise';
import { longestStreak } from '../domain/practice';
import { GlossLine, useGlossReady } from './gloss';

/** Paragraphs of a reading passage are separated by a blank line. */
const PARAGRAPH_BREAK = '\n\n';

export interface ExerciseRunnerProps {
  /** Key for the per-device best score, e.g. "grammar". */
  mode: string;
  title: string;
  /** Builds a fresh set (called on open and on "Practise again"). */
  build: () => ExerciseQuestion[];
  /** Where "back" goes. Defaults to the English home. */
  back?: { to: string; label: string };
  /** Shown above the result, e.g. a level estimate for a test. */
  summary?: (
    results: readonly boolean[],
    questions: readonly ExerciseQuestion[],
  ) => React.ReactNode;
}

/**
 * One run of multiple-choice exercises: the question (with its reading passage if it has one),
 * immediate feedback with the reason in English and Vietnamese, and a summary that lists what was
 * missed. Like every practice mode it has no clock and never changes the review schedule.
 */
export function ExerciseRunner({ mode, title, build, back, summary }: ExerciseRunnerProps) {
  const BACK = back ?? { to: '/practice/english', label: t('English') };
  const navigate = useNavigate();
  useGlossReady();
  const [questions, setQuestions] = useState<ExerciseQuestion[]>(build);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [outcome, setOutcome] = useState<RecordOutcome | null>(null);

  const total = questions.length;
  const finished = index >= total;
  const question = questions[index];

  const choose = useCallback(
    (option: number) => {
      if (picked !== null || !question) return;
      setPicked(option);
      setResults((r) => [...r, option === question.correct]);
    },
    [picked, question],
  );

  const next = () => {
    if (index + 1 >= total) {
      setOutcome(
        recordRun(mode, {
          correct: results.filter(Boolean).length,
          total,
          streak: longestStreak(results),
        }),
      );
    }
    setPicked(null);
    setIndex((i) => i + 1);
  };

  const again = () => {
    setQuestions(build());
    setIndex(0);
    setPicked(null);
    setResults([]);
    setOutcome(null);
  };

  if (finished) {
    const correct = results.filter(Boolean).length;
    const missed = questions.filter((_, i) => results[i] === false);
    return (
      <Screen title={title} back={BACK}>
        <Card>
          <h2 className="type-title-2" role="status">
            {t('{score} of {total} correct', { score: correct, total })}
          </h2>
          {outcome && (
            <p className="mt-1 type-body text-muted">
              {outcome.newBest ? `${t('New best!')} ` : ''}
              {t('Best: {correct} of {total}', {
                correct: outcome.record.bestCorrect,
                total: outcome.record.bestTotal,
              })}
              {' · '}
              {t('Best streak: {n}', { n: outcome.record.bestStreak })}
            </p>
          )}
          <p className="mt-1 type-footnote text-muted">
            {t('Practice only: this does not change your review schedule.')}
          </p>
        </Card>
        {summary?.(results, questions)}

        <section aria-labelledby="missed-title" className="mt-4">
          <h2 id="missed-title" className="px-1 type-headline">
            {t('Questions to look at again')}
          </h2>
          {missed.length === 0 ? (
            <p className="mt-2 px-1 type-body text-muted">
              {t('No misses. Every answer was right.')}
            </p>
          ) : (
            <ul className="mt-2 space-y-2">
              {missed.map((q) => (
                <li key={q.id}>
                  <Card>
                    <p className="type-subhead text-muted">{t(q.kind)}</p>
                    <p className="mt-1 type-body">{q.prompt}</p>
                    <p className="mt-1 type-headline text-success">{q.options[q.correct]}</p>
                    <p className="mt-1 type-subhead text-muted">{q.explanation}</p>
                    <GlossLine text={viEntry(q.explanation)} />
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="mt-4 flex flex-col gap-2">
          <Button onClick={again}>{t('Practise again')}</Button>
          <Button variant="secondary" onClick={() => void navigate(BACK.to)}>
            {t('Back to {label}', { label: BACK.label })}
          </Button>
        </div>
      </Screen>
    );
  }

  if (!question) return <Screen title={title} back={BACK} />;

  const answered = picked !== null;
  const right = picked === question.correct;
  const answer = question.options[question.correct] ?? '';
  // Reading texts: offer the Vietnamese translation once answered, only if every paragraph has one.
  const translated = question.passage?.split(PARAGRAPH_BREAK).map((p) => viEntry(p));
  const translation = translated && translated.every((p) => p !== undefined) ? translated : null;
  return (
    <Screen title={title} back={BACK}>
      <ProgressBar value={index / total} label={t('Practice progress')} />
      <p className="mt-2 px-1 type-footnote text-muted">
        {t('Question {n} of {total}', { n: index + 1, total })}
      </p>
      <Card className="mt-3">
        <p className="type-subhead text-muted">
          {t(question.kind)} · {t(question.instruction)}
        </p>
        {question.passage && (
          <div
            className="mt-2 rounded-xl border border-border bg-surface p-3"
            role="group"
            aria-label={t('Reading text')}
          >
            {question.passage.split(PARAGRAPH_BREAK).map((paragraph, i) => (
              <p key={i} className={cn('type-body', i > 0 && 'mt-2')} lang="en">
                {paragraph}
              </p>
            ))}
          </div>
        )}
        <h2 className="mt-2 type-headline" lang="en">
          {question.prompt}
        </h2>
        <div className="mt-3 space-y-2" role="group" aria-label={t('Answers')}>
          {question.options.map((option, i) => {
            const isRight = i === question.correct;
            const isPicked = picked === i;
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => choose(i)}
                className={cn(
                  'flex min-h-[44px] w-full items-center rounded-xl border px-3 py-2 text-left type-body',
                  answered && isRight
                    ? 'border-success bg-surface'
                    : isPicked
                      ? 'border-danger bg-surface'
                      : 'border-border bg-surface',
                )}
              >
                <span className="min-w-0 flex-1 break-words" lang="en">
                  {option}
                </span>
                {answered && isRight && (
                  <span className="ml-2 type-footnote font-medium text-success">
                    {t('Correct')}
                  </span>
                )}
                {isPicked && !isRight && (
                  <span className="ml-2 type-footnote font-medium text-danger">
                    {t('Not this one')}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>
      <div aria-live="polite" className="mt-3">
        {answered && (
          <>
            <p className={cn('type-headline', right ? 'text-success' : 'text-danger')}>
              {right ? t('Correct!') : t('Not quite. The answer is “{answer}”.', { answer })}
            </p>
            <div className="mt-3 space-y-1 rounded-xl border border-border bg-surface p-3">
              <p className="type-body">{question.explanation}</p>
              <GlossLine text={viEntry(question.explanation)} />
              <GlossLine text={viEntry(question.prompt)} className="type-subhead text-muted" />
            </div>
            {translation && (
              <details className="mt-3 rounded-xl border border-border bg-surface p-3">
                <summary className="min-h-[44px] cursor-pointer py-2 type-subhead font-medium">
                  {t('Show the Vietnamese translation of the text')}
                </summary>
                {translation.map((paragraph, i) => (
                  <p key={i} className="mt-2 type-body" lang="vi">
                    {paragraph}
                  </p>
                ))}
              </details>
            )}
          </>
        )}
      </div>
      {answered && (
        <div className="mt-4">
          <Button fullWidth onClick={next}>
            {index + 1 === total ? t('See result') : t('Next question')}
          </Button>
        </div>
      )}
    </Screen>
  );
}
