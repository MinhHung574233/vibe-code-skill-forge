import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { t } from '@/i18n/core';
import { lessonById } from '../domain/course';
import type { Suggestion } from '../domain/practicePlan';
import { TSUMEGO_PROBLEMS } from '../domain/tsumego';

const PRIMARY_LINK =
  'inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:scale-[0.98] active:opacity-80';

/**
 * "Today's practice": ONE next step, chosen from the learner's own data (see `suggestNext`).
 * Nothing to start or stop: tapping the button goes straight to the exercise.
 */
export function TodayCard({ suggestion, base }: { suggestion: Suggestion; base: string }) {
  let body: string;
  let detail: string | null = null;
  let action: ReactNode;

  switch (suggestion.kind) {
    case 'lesson': {
      const lesson = lessonById(suggestion.lessonId);
      body = t('Next lesson step: {lesson}', { lesson: t(lesson?.title ?? '') });
      detail = t('Step {n} of {total}', {
        n: suggestion.index + 1,
        total: lesson?.exercises.length ?? 0,
      });
      action = (
        <Link to={`${base}/learn/${suggestion.lessonId}`} className={PRIMARY_LINK}>
          {t('Continue learning')}
        </Link>
      );
      break;
    }
    case 'capture':
      body = t('Win a Capture Go game: {size}×{size} board, first to capture {n}.', {
        size: suggestion.size,
        n: suggestion.target,
      });
      action = (
        <Link
          to={`${base}/capture?size=${suggestion.size}&target=${suggestion.target}`}
          className={PRIMARY_LINK}
        >
          {t('Play Capture Go')}
        </Link>
      );
      break;
    case 'count':
      body = t('Count the score of a finished game: who wins?');
      action = (
        <Link to={`${base}/count`} className={PRIMARY_LINK}>
          {t('Start counting')}
        </Link>
      );
      break;
    case 'tsumego': {
      const problem = TSUMEGO_PROBLEMS.find((p) => p.id === suggestion.problemId);
      body = t('Solve the next life-and-death problem: {title}', {
        title: t(problem?.title ?? ''),
      });
      action = (
        <Link to={`${base}/tsumego/${suggestion.problemId}`} className={PRIMARY_LINK}>
          {t('Solve it')}
        </Link>
      );
      break;
    }
    case 'game':
      body = t('You have done everything on the list. Play a full game against the computer.');
      action = (
        <Button
          fullWidth
          onClick={() => document.getElementById('new-heading')?.scrollIntoView?.()}
        >
          {t('Set up a game')}
        </Button>
      );
      break;
  }

  return (
    <Card className="mb-4" role="region" aria-labelledby="today-heading">
      <h2 id="today-heading" className="type-title-2">
        {t("Today's practice")}
      </h2>
      <p className="mt-1 type-body">{body}</p>
      {detail && <p className="mt-1 type-subhead text-muted tabular-nums">{detail}</p>}
      <div className="mt-4">{action}</div>
    </Card>
  );
}
