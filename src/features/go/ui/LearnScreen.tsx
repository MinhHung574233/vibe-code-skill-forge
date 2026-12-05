import { useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { loadLearnDone } from '../data/practiceStore';
import { LESSONS, TOTAL_STEPS, doneInLesson, nextExercise } from '../domain/course';
import { useGoContext } from './hooks';

const PRIMARY_LINK =
  'inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:scale-[0.98] active:opacity-80';

/** The course: eight short lessons, with where the learner left off. */
export function LearnScreen() {
  const { base } = useGoContext();
  const [done] = useState(loadLearnDone);
  const next = nextExercise(done);
  const doneCount = LESSONS.reduce((n, l) => n + doneInLesson(l, done), 0);

  return (
    <Screen title={t('Learn to play')} back={{ to: base, label: t('Go') }}>
      <p className="type-subhead text-muted">
        {t(
          'Short steps, each one a small board with a goal. There is nothing to start or stop: just answer.',
        )}
      </p>
      <div className="mt-4 space-y-2">
        <p className="type-subhead font-medium tabular-nums">
          {t('{done} of {total} steps done', { done: doneCount, total: TOTAL_STEPS })}
        </p>
        <ProgressBar value={doneCount / TOTAL_STEPS} label={t('Course progress')} />
      </div>
      <div className="mt-4">
        {next ? (
          <Link to={`${base}/learn/${next.lesson.id}`} className={PRIMARY_LINK}>
            {doneCount === 0 ? t('Start the course') : t('Continue the course')}
          </Link>
        ) : (
          <p className="type-headline text-success">{t('You finished the course. Well done!')}</p>
        )}
      </div>

      <Section title={t('Lessons')}>
        {LESSONS.map((lesson, i) => {
          const count = doneInLesson(lesson, done);
          const complete = count === lesson.exercises.length;
          return (
            <ListRow
              key={lesson.id}
              title={`${i + 1}. ${t(lesson.title)}`}
              subtitle={t('{done} of {total} steps', {
                done: count,
                total: lesson.exercises.length,
              })}
              to={`${base}/learn/${lesson.id}`}
              accessory={
                <span className="flex items-center gap-1 text-muted">
                  {complete && (
                    <Icon name="check" size={20} className="text-success" label={t('Done')} />
                  )}
                  <Icon name="chevronRight" size={18} />
                </span>
              }
            />
          );
        })}
      </Section>
    </Screen>
  );
}
