import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { scoreQuiz, type Lesson, type QuizResult } from '@/features/learning/domain/learning';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import type { Chapter } from './types';

/** The shared quiz scorer works on lessons: wrap a chapter's questions in one. */
function asLesson(chapter: Chapter): Lesson {
  return {
    id: chapter.id,
    title: chapter.title,
    minutes: chapter.minutes,
    summary: chapter.summary,
    blocks: [],
    quiz: chapter.quiz,
  };
}

interface ChapterQuizProps {
  chapter: Chapter;
  next: Chapter | undefined;
  backTo: string;
  /** Called when the learner passes (2 of 3 right). */
  onPassed: () => void;
}

/** Three questions, 2 right to complete the chapter. Same look as the Java and Tools quizzes. */
export function ChapterQuiz({ chapter, next, backTo, onPassed }: ChapterQuizProps) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => chapter.quiz.map(() => null));
  const [result, setResult] = useState<QuizResult | null>(null);
  const checked = result !== null;
  const allAnswered = answers.every((a) => a !== null);

  const check = () => {
    const scored = scoreQuiz(asLesson(chapter), answers);
    setResult(scored);
    if (scored.passed) onPassed();
  };

  const retry = () => {
    setAnswers(chapter.quiz.map(() => null));
    setResult(null);
  };

  return (
    <div className="space-y-4">
      {chapter.quiz.map((question, qi) => {
        const right = result?.perQuestion[qi];
        return (
          <Card key={qi} role="group" aria-labelledby={`cq-${qi}`}>
            <h2 id={`cq-${qi}`} className="type-headline">
              {qi + 1}. {t(question.prompt)}
            </h2>
            <div className="mt-3 space-y-2" role="radiogroup" aria-labelledby={`cq-${qi}`}>
              {question.options.map((option, oi) => {
                const selected = answers[qi] === oi;
                const showCorrect = checked && oi === question.correct;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={checked}
                    onClick={() => setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))}
                    className={cn(
                      'flex min-h-[44px] w-full items-center rounded-xl border px-3 py-2 text-left type-body',
                      selected ? 'border-accent bg-accent-soft' : 'border-border bg-surface',
                      showCorrect && 'border-success',
                    )}
                  >
                    <span className="min-w-0 flex-1 break-words">{t(option)}</span>
                    {showCorrect && (
                      <span className="ml-2 type-footnote font-medium text-success">
                        {t('Correct')}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {checked && (
              <p className="mt-3 type-subhead">
                <span className="font-semibold">{right ? t('Right.') : t('Not quite.')} </span>
                {t(question.explain)}
              </p>
            )}
          </Card>
        );
      })}

      {!checked && (
        <Button fullWidth disabled={!allAnswered} onClick={check}>
          {allAnswered ? t('Check answers') : t('Answer all 3 questions')}
        </Button>
      )}

      {result && (
        <Card>
          <h2 className="type-title-2" role="status">
            {t('{correct} of {total} correct', { correct: result.correct, total: result.total })}
          </h2>
          <p className="mt-1 type-body text-muted">
            {result.passed
              ? t('Chapter complete.')
              : t('You need 2 correct answers to complete the chapter. Read it again and retry.')}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {result.passed && next && (
              <Link
                to={`/practice/rubik/learn/${next.id}`}
                className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:opacity-80"
              >
                {t('Next chapter')}
              </Link>
            )}
            {!result.passed && <Button onClick={retry}>{t('Try the quiz again')}</Button>}
            <Link
              to={backTo}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-accent-soft px-5 type-headline text-accent active:opacity-80"
            >
              {t('Back to the course')}
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}
