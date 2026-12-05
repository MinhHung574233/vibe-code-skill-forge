import { useState } from 'react';
import { useParams } from 'react-router';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { COURSE_CHAPTERS } from './chapters';
import { ChapterQuiz } from './ChapterQuiz';
import { BlockView } from './CourseBlocks';
import { useCourseProgress } from './courseProgress';
import type { Chapter } from './types';

const COURSE_PATH = '/practice/rubik/learn';

export function ChapterScreen() {
  const { chapterId } = useParams();
  const chapter = COURSE_CHAPTERS.find((c) => c.id === chapterId);
  const back = { to: COURSE_PATH, label: t('Learn') };
  if (!chapter) {
    return (
      <Screen title={t('Chapter')} back={back}>
        <EmptyState
          icon="info"
          title={t('Chapter not found')}
          description={t('This chapter does not exist.')}
        />
      </Screen>
    );
  }
  // Remount per chapter so quiz and challenge state never leak between chapters.
  return <ChapterView key={chapter.id} chapter={chapter} back={back} />;
}

function ChapterView({ chapter, back }: { chapter: Chapter; back: { to: string; label: string } }) {
  const { completed, complete } = useCourseProgress();
  const [stage, setStage] = useState<'read' | 'quiz'>('read');
  const index = COURSE_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const next = COURSE_CHAPTERS[index + 1];

  return (
    <Screen title={t(chapter.title)} back={back}>
      {stage === 'read' ? (
        <>
          <p className="px-1 type-subhead text-muted">
            {t('Chapter {n} of {total}', { n: index + 1, total: COURSE_CHAPTERS.length })} ·{' '}
            {t('{n} min read', { n: chapter.minutes })}
            {completed.has(chapter.id) ? ` · ${t('Done')}` : ''}
          </p>
          <div className="mt-3 space-y-4">
            {chapter.blocks.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
          <div className="mt-6">
            <Button fullWidth onClick={() => setStage('quiz')}>
              {t('Take the quiz')}
            </Button>
          </div>
        </>
      ) : (
        <ChapterQuiz
          chapter={chapter}
          next={next}
          backTo={back.to}
          onPassed={() => complete(chapter.id)}
        />
      )}
    </Screen>
  );
}
