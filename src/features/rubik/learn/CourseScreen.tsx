import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { t } from '@/i18n/core';
import { COURSE_CHAPTERS } from './chapters';
import { nextChapterId, useCourseProgress } from './courseProgress';
import type { CourseLevel } from './types';

const LEVELS: readonly CourseLevel[] = ['newbie', 'beginner', 'intermediate', 'advanced'];

function levelTitle(level: CourseLevel): string {
  switch (level) {
    case 'newbie':
      return t('Start here: the basics');
    case 'beginner':
      return t('Beginner method: solve the whole cube');
    case 'intermediate':
      return t('Intermediate: go faster');
    case 'advanced':
      return t('Advanced');
  }
}

/** The course: every chapter by level, with progress and a "continue" button. */
export function CourseScreen() {
  const { completed } = useCourseProgress();
  const total = COURSE_CHAPTERS.length;
  const done = COURSE_CHAPTERS.filter((c) => completed.has(c.id)).length;
  const nextId = nextChapterId(
    COURSE_CHAPTERS.map((c) => c.id),
    completed,
  );
  const next = COURSE_CHAPTERS.find((c) => c.id === nextId);

  return (
    <Screen title={t('Learn the cube')} back={{ to: '/practice/rubik', label: t('Rubik’s Cube') }}>
      <Card>
        <p className="type-subhead text-muted">{t('Your progress')}</p>
        <p className="type-title-2 tabular-nums">
          {t('{done} of {total} chapters', { done, total })}
        </p>
        <div className="mt-2">
          <ProgressBar
            value={total === 0 ? 0 : done / total}
            label={t('{done} of {total} chapters completed', { done, total })}
          />
        </div>
        {next && (
          <Link
            to={`/practice/rubik/learn/${next.id}`}
            className="mt-3 flex min-h-[50px] items-center justify-center rounded-xl bg-accent px-5 text-center type-headline text-on-accent active:opacity-80"
          >
            {done === 0
              ? t('Start: {title}', { title: t(next.title) })
              : t('Continue: {title}', { title: t(next.title) })}
          </Link>
        )}
        {!next && total > 0 && (
          <p className="mt-3 type-body">{t('You have finished every chapter. Well done!')}</p>
        )}
      </Card>

      <Section title={t('Tools')}>
        <ListRow
          title={t('Cube lab')}
          subtitle={t('A cube you can turn, undo and scramble')}
          icon="cube"
          to="/practice/rubik/lab"
        />
        <ListRow
          title={t('What do these letters mean?')}
          subtitle={t('R, U, F and the marks after them')}
          icon="info"
          to="/practice/rubik/learn/rubik-symbols"
        />
      </Section>

      {LEVELS.map((level) => {
        const chapters = COURSE_CHAPTERS.filter((c) => c.level === level);
        if (chapters.length === 0) return null;
        return (
          <Section key={level} title={levelTitle(level)}>
            {chapters.map((chapter) => (
              <ListRow
                key={chapter.id}
                title={`${COURSE_CHAPTERS.indexOf(chapter) + 1}. ${t(chapter.title)}`}
                subtitle={`${t('{n} min', { n: chapter.minutes })} · ${t(chapter.summary)}`}
                to={`/practice/rubik/learn/${chapter.id}`}
                accessory={
                  completed.has(chapter.id) ? <Badge tone="success">{t('Done')}</Badge> : undefined
                }
              />
            ))}
          </Section>
        );
      })}
    </Screen>
  );
}
