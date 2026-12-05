import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { loadLearnDone, markLearnDone } from '../data/practiceStore';
import { LESSONS, lessonById, type Lesson } from '../domain/course';
import { ExerciseView } from './ExerciseView';
import { useGoContext } from './hooks';

const PRIMARY_LINK =
  'inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-accent px-5 type-headline text-on-accent active:scale-[0.98] active:opacity-80';

export function LessonScreen() {
  const { base } = useGoContext();
  const { lessonId } = useParams();
  const lesson = lessonById(lessonId ?? '');
  if (!lesson) {
    return (
      <Screen title={t('Lesson')} back={{ to: `${base}/learn`, label: t('Learn to play') }}>
        <EmptyState
          icon="book"
          title={t('Lesson not found')}
          description={t('Pick a lesson from the list.')}
        />
      </Screen>
    );
  }
  // keyed so moving to the next lesson starts with fresh state
  return <LessonView key={lesson.id} lesson={lesson} />;
}

function LessonView({ lesson }: { lesson: Lesson }) {
  const { base } = useGoContext();
  const [index, setIndex] = useState(() => {
    const done = loadLearnDone();
    const first = lesson.exercises.findIndex((e) => !done.has(e.id));
    return first < 0 ? 0 : first;
  });
  const exercise = lesson.exercises[index];
  const lessonIndex = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = LESSONS[lessonIndex + 1];
  const last = index === lesson.exercises.length - 1;
  if (!exercise) return null;

  return (
    <Screen title={t(lesson.title)} back={{ to: `${base}/learn`, label: t('Learn to play') }}>
      <Card className="mb-4">
        <p className="type-body">{t(lesson.intro)}</p>
      </Card>

      <div className="mb-3 space-y-2">
        <p className="type-subhead font-medium tabular-nums">
          {t('Step {n} of {total}', { n: index + 1, total: lesson.exercises.length })}
        </p>
        <ProgressBar value={index / lesson.exercises.length} label={t('Lesson progress')} />
      </div>

      <ExerciseView
        // keyed so each step starts with a fresh board and fresh feedback
        key={exercise.id}
        exercise={exercise}
        onSolved={(solved) => markLearnDone(solved.id)}
        next={
          !last ? (
            <Button onClick={() => setIndex(index + 1)}>{t('Next step')}</Button>
          ) : nextLesson ? (
            <Link to={`${base}/learn/${nextLesson.id}`} className={PRIMARY_LINK}>
              {t('Next lesson: {title}', { title: t(nextLesson.title) })}
            </Link>
          ) : (
            <>
              <p className="type-headline text-success">
                {t('You finished the course. Well done!')}
              </p>
              <Link to={`${base}/capture`} className={PRIMARY_LINK}>
                {t('Practise with Capture Go')}
              </Link>
            </>
          )
        }
      />
    </Screen>
  );
}
