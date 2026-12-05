import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Link, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { toLocalDate } from '@/core/time/localDate';
import { useNow } from '@/hooks/useNow';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import { loadDaily, loadMissed, recordStoredAnswer, saveDailyResult } from '../data/practiceStore';
import {
  MIXED_REVIEW,
  WEAK_SPOTS,
  currentStreak,
  dailyResultFor,
  dailySet,
  lessonQuestions,
  mulberry32,
  topicSet,
  weakCount,
  DAILY_COUNT,
  type PracticeMode,
  type PracticeQuestion,
} from '../domain/practice';
import type { LearningConfig } from './LearningModule';
import { useCompleted } from './useLessons';

const MODE_ICONS: Record<string, 'refresh' | 'target' | 'terminal' | 'search'> = {
  review: 'refresh',
  weak: 'target',
  commands: 'terminal',
  tasks: 'search',
};

/** Shared modes plus the module's own, in the order the home shows them. */
export function practiceModes(config: LearningConfig): readonly PracticeMode[] {
  return [MIXED_REVIEW, WEAK_SPOTS, ...(config.extraPractice ?? [])];
}

function randomSeed(): number {
  return Math.floor(Math.random() * 4294967296);
}

function questionCount(n: number): string {
  return n === 1 ? t('{n} question', { n }) : t('{n} questions', { n });
}

function streakText(days: number): string {
  return t('{n}-day streak', { n: days });
}

// ---------------------------------------------------------------------------------------------
// The question loop

interface Answered {
  question: PracticeQuestion;
  right: boolean;
}

interface SessionProps {
  moduleId: string;
  basePath: string;
  title: string;
  back: { to: string; label: string };
  questions: readonly PracticeQuestion[];
  /** Called once, with the score, when the last answer has been seen. */
  onFinish?: (correct: number, total: number) => void;
  onAgain?: () => void;
  /** Shown in the summary under the score (e.g. the Daily 5 streak). */
  summaryNote?: ReactNode;
}

function promptText(q: PracticeQuestion): string {
  const args: Record<string, string> = {};
  for (const [key, value] of Object.entries(q.promptArgs ?? {})) args[key] = t(value);
  return t(q.prompt, args);
}

/**
 * One question at a time: a tap on an option shows the verdict and the explanation at once, a
 * second tap moves on, and a short summary ends the round. No timer, and nothing here records a
 * session: the app-wide tracker counts active practice time by itself.
 */
export function PracticeSession({
  moduleId,
  basePath,
  title,
  back,
  questions,
  onFinish,
  onAgain,
  summaryNote,
}: SessionProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answered, setAnswered] = useState<Answered[]>([]);
  const nextRef = useRef<HTMLDivElement>(null);

  const total = questions.length;
  const finished = index >= total;
  const question = questions[index];

  useEffect(() => {
    if (picked !== null) nextRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [picked]);

  const pick = (optionIndex: number) => {
    if (!question || picked !== null) return;
    const right = optionIndex === question.correct;
    setPicked(optionIndex);
    setAnswered((prev) => [...prev, { question, right }]);
    recordStoredAnswer(moduleId, question.id, right);
  };

  const next = () => {
    const after = index + 1;
    setIndex(after);
    setPicked(null);
    if (after >= total) {
      onFinish?.(answered.filter((a) => a.right).length, total);
    }
  };

  if (finished) {
    return (
      <Screen title={title} back={back}>
        <Summary
          basePath={basePath}
          back={back}
          answered={answered}
          note={summaryNote}
          onAgain={onAgain}
        />
      </Screen>
    );
  }

  return (
    <Screen title={title} back={back}>
      <div className="mb-3 px-1">
        <p className="mb-1 type-subhead text-muted tabular-nums">
          {t('Question {n} of {total}', { n: index + 1, total })}
        </p>
        <ProgressBar
          value={index / total}
          label={t('Question {n} of {total}', { n: index + 1, total })}
        />
      </div>
      {question && (
        <QuestionCard
          key={`${question.id}-${index}`}
          question={question}
          picked={picked}
          onPick={pick}
          nextRef={nextRef}
          isLast={index + 1 >= total}
          onNext={next}
        />
      )}
    </Screen>
  );
}

function QuestionCard({
  question,
  picked,
  onPick,
  onNext,
  isLast,
  nextRef,
}: {
  question: PracticeQuestion;
  picked: number | null;
  onPick: (optionIndex: number) => void;
  onNext: () => void;
  isLast: boolean;
  nextRef: RefObject<HTMLDivElement | null>;
}) {
  const answeredNow = picked !== null;
  const right = picked === question.correct;
  const headingId = 'practice-question';
  return (
    <Card>
      <h2 id={headingId} className="type-headline break-words">
        {promptText(question)}
      </h2>
      <div className="mt-3 space-y-2" role="radiogroup" aria-labelledby={headingId}>
        {question.options.map((option, oi) => {
          const isPicked = picked === oi;
          const isRight = answeredNow && oi === question.correct;
          const isWrongPick = answeredNow && isPicked && !isRight;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isPicked}
              disabled={answeredNow}
              onClick={() => onPick(oi)}
              className={cn(
                'flex min-h-[44px] w-full items-center rounded-xl border px-3 py-2 text-left type-body disabled:opacity-100',
                isRight
                  ? 'border-success bg-accent-soft'
                  : isWrongPick
                    ? 'border-danger bg-surface'
                    : 'border-border bg-surface',
                answeredNow && !isRight && !isWrongPick && 'opacity-70',
              )}
            >
              <span className="min-w-0 flex-1 break-words">{t(option)}</span>
              {isRight && (
                <span className="ml-2 inline-flex items-center gap-1 type-footnote font-medium text-success">
                  <Icon name="check" size={16} />
                  {t('Correct')}
                </span>
              )}
              {isWrongPick && (
                <span className="ml-2 inline-flex items-center gap-1 type-footnote font-medium text-danger">
                  <Icon name="x" size={16} />
                  {t('Your answer')}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div role="status" aria-live="polite" className="mt-3 type-subhead">
        {answeredNow && (
          <p>
            <span className="font-semibold">{right ? t('Right.') : t('Not quite.')} </span>
            {!right && (
              <span>
                {t('The right answer is: {answer}', {
                  answer: t(question.options[question.correct] ?? ''),
                })}{' '}
              </span>
            )}
            {t(question.explain)}
          </p>
        )}
      </div>
      {answeredNow && (
        <div ref={nextRef} className="mt-4">
          <Button fullWidth onClick={onNext}>
            {isLast ? t('See summary') : t('Next question')}
          </Button>
        </div>
      )}
    </Card>
  );
}

function Summary({
  basePath,
  back,
  answered,
  note,
  onAgain,
}: {
  basePath: string;
  back: { to: string; label: string };
  answered: readonly Answered[];
  note?: ReactNode;
  onAgain?: () => void;
}) {
  const correct = answered.filter((a) => a.right).length;
  const topics = new Map<string, { topic: string; lessonId?: string }>();
  for (const a of answered) {
    if (!a.right && !topics.has(a.question.topic)) {
      topics.set(a.question.topic, { topic: a.question.topic, lessonId: a.question.lessonId });
    }
  }
  return (
    <Card>
      <h2 className="type-title-2" role="status">
        {t('{correct} of {total} correct', { correct, total: answered.length })}
      </h2>
      {note}
      {topics.size === 0 ? (
        <p className="mt-1 type-body text-muted">{t('Every answer was right. Nice work.')}</p>
      ) : (
        <div className="mt-3">
          <h3 className="type-headline">{t('Topics to revisit')}</h3>
          <ul className="mt-1">
            {[...topics.values()].map(({ topic, lessonId }) => (
              <li key={topic}>
                {lessonId ? (
                  <Link
                    to={`${basePath}/lesson/${lessonId}`}
                    className="flex min-h-[44px] items-center gap-1 type-body text-accent"
                  >
                    <span className="min-w-0 flex-1 break-words">{t(topic)}</span>
                    <Icon name="chevronRight" size={18} />
                  </Link>
                ) : (
                  <span className="flex min-h-[44px] items-center type-body">{t(topic)}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-4 flex flex-col gap-2">
        {onAgain && <Button onClick={onAgain}>{t('Practice again')}</Button>}
        <Link
          to={back.to}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-accent-soft px-5 type-headline text-accent active:opacity-80"
        >
          {t('Back to {title}', { title: back.label })}
        </Link>
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------------------------------------
// Mode screens

function moduleBack(config: LearningConfig) {
  return { to: config.basePath, label: t(config.title) };
}

function Loading({ config, title }: { config: LearningConfig; title: string }) {
  return (
    <Screen title={title} back={moduleBack(config)}>
      <p aria-busy="true" className="px-1 type-body text-muted">
        {t('Loading…')}
      </p>
    </Screen>
  );
}

function ModeNotFound({ config }: { config: LearningConfig }) {
  return (
    <Screen title={t('Practice')} back={moduleBack(config)}>
      <EmptyState
        icon="info"
        title={t('Practice mode not found')}
        description={t('This practice mode does not exist.')}
      />
    </Screen>
  );
}

/** Shared by the mode and topic screens: builds a set once, shows it, or explains why it is empty. */
function BuiltSession({
  config,
  title,
  back,
  build,
  empty,
  onAgain,
}: {
  config: LearningConfig;
  title: string;
  back: { to: string; label: string };
  build: () => PracticeQuestion[];
  empty: { title: string; description: string };
  onAgain: () => void;
}) {
  const [questions] = useState(build);
  if (questions.length === 0) {
    return (
      <Screen title={title} back={back}>
        <EmptyState
          icon="info"
          title={t(empty.title)}
          description={t(empty.description)}
          action={
            <Link
              to={config.basePath}
              className="inline-flex min-h-[44px] items-center type-callout text-accent"
            >
              {t('Back to {title}', { title: t(config.title) })}
            </Link>
          }
        />
      </Screen>
    );
  }
  return (
    <PracticeSession
      moduleId={config.moduleId}
      basePath={config.basePath}
      title={title}
      back={back}
      questions={questions}
      onAgain={onAgain}
    />
  );
}

export function ModeScreen({ config }: { config: LearningConfig }) {
  const { modeId } = useParams();
  const mode = practiceModes(config).find((m) => m.id === modeId);
  const completed = useCompleted();
  const [round, setRound] = useState(0);
  if (!mode) return <ModeNotFound config={config} />;
  if (!completed) return <Loading config={config} title={t(mode.title)} />;
  return (
    <BuiltSession
      key={round}
      config={config}
      title={t(mode.title)}
      back={moduleBack(config)}
      empty={mode.empty}
      build={() =>
        mode.build({
          paths: config.paths,
          completed,
          missed: loadMissed(config.moduleId),
          rng: mulberry32(randomSeed()),
        })
      }
      onAgain={() => setRound((r) => r + 1)}
    />
  );
}

export function DailyScreen({ config }: { config: LearningConfig }) {
  const date = toLocalDate(useNow());
  const [daily, setDaily] = useState(() => loadDaily(config.moduleId));
  const [questions] = useState(() => dailySet(lessonQuestions(config.paths), date));
  const result = dailyResultFor(daily, date);
  const [phase, setPhase] = useState<'done' | 'play'>(() => (result ? 'done' : 'play'));
  const [round, setRound] = useState(0);
  const title = t('Daily 5');
  const back = moduleBack(config);
  const streak = currentStreak(daily, date);

  if (phase === 'done' && result) {
    return (
      <Screen title={title} back={back}>
        <Card>
          <h2 className="type-title-2" role="status">
            {t('Today’s Daily 5 is done: {correct} of {total} correct', {
              correct: result.correct,
              total: result.total,
            })}
          </h2>
          <p className="mt-1 type-body text-muted">{streakText(streak)}</p>
          <p className="mt-1 type-body text-muted">
            {t('Come back tomorrow for five new questions.')}
          </p>
          <div className="mt-4">
            <Button variant="secondary" fullWidth onClick={() => setPhase('play')}>
              {t('Go through today’s questions again')}
            </Button>
          </div>
        </Card>
      </Screen>
    );
  }

  return (
    <PracticeSession
      key={round}
      moduleId={config.moduleId}
      basePath={config.basePath}
      title={title}
      back={back}
      questions={questions}
      onFinish={(correct, total) =>
        setDaily(saveDailyResult(config.moduleId, date, correct, total))
      }
      onAgain={() => setRound((r) => r + 1)}
      summaryNote={
        streak > 0 ? <p className="mt-1 type-body text-muted">{streakText(streak)}</p> : null
      }
    />
  );
}

export function TopicPickerScreen({ config }: { config: LearningConfig }) {
  return (
    <Screen title={t('Topic drill')} back={moduleBack(config)}>
      <p className="px-1 type-body text-muted">
        {t('Pick a path or a single lesson and answer all of its questions.')}
      </p>
      {config.paths.map((path) => {
        const n = path.lessons.reduce((sum, l) => sum + l.quiz.length, 0);
        return (
          <Section key={path.id} title={t(path.title)}>
            <ListRow
              title={t('Whole path')}
              subtitle={questionCount(n)}
              to={`${config.basePath}/practice/topic/${path.id}`}
            />
            {path.lessons.map((lesson) => (
              <ListRow
                key={lesson.id}
                title={t(lesson.title)}
                subtitle={questionCount(lesson.quiz.length)}
                to={`${config.basePath}/practice/topic/${lesson.id}`}
              />
            ))}
          </Section>
        );
      })}
    </Screen>
  );
}

export function TopicScreen({ config }: { config: LearningConfig }) {
  const { topicId = '' } = useParams();
  const [round, setRound] = useState(0);
  const path = config.paths.find((p) => p.id === topicId);
  const lesson = config.paths.flatMap((p) => p.lessons).find((l) => l.id === topicId);
  const name = path?.title ?? lesson?.title;
  const back = { to: `${config.basePath}/practice/topic`, label: t('Topic drill') };
  if (!name) {
    return (
      <Screen title={t('Topic drill')} back={back}>
        <EmptyState
          icon="info"
          title={t('Topic not found')}
          description={t('This path or lesson does not exist.')}
        />
      </Screen>
    );
  }
  return (
    <BuiltSession
      key={round}
      config={config}
      title={t(name)}
      back={back}
      empty={{ title: 'No questions yet', description: 'This topic has no questions.' }}
      build={() => topicSet(config.paths, topicId, mulberry32(randomSeed()))}
      onAgain={() => setRound((r) => r + 1)}
    />
  );
}

// ---------------------------------------------------------------------------------------------
// Home section

/** The module home's "Practice" section: one row per mode, each saying what is waiting. */
export function PracticeSection({ config }: { config: LearningConfig }) {
  const date = toLocalDate(useNow());
  const [missed] = useState(() => loadMissed(config.moduleId));
  const [daily] = useState(() => loadDaily(config.moduleId));
  const result = dailyResultFor(daily, date);
  const streak = currentStreak(daily, date);
  const weak = weakCount(lessonQuestions(config.paths), missed);
  const base = `${config.basePath}/practice`;

  const dailyParts = [
    result
      ? t('Done today: {correct} of {total} correct', {
          correct: result.correct,
          total: result.total,
        })
      : t('{n} questions, the same all day', { n: DAILY_COUNT }),
  ];
  if (streak > 0) dailyParts.push(streakText(streak));

  return (
    <Section
      title={t('Practice')}
      footer={t('No timer to start: your practice time counts by itself.')}
    >
      <ListRow
        icon="flame"
        title={t('Daily 5')}
        subtitle={dailyParts.join(' · ')}
        to={`${base}/daily`}
        accessory={result ? <Icon name="check" size={20} className="text-success" /> : undefined}
      />
      {practiceModes(config).map((mode) => (
        <ListRow
          key={mode.id}
          icon={MODE_ICONS[mode.id] ?? 'book'}
          title={t(mode.title)}
          subtitle={
            mode.id === 'weak'
              ? weak > 0
                ? t('{n} to review', { n: weak })
                : t('None yet. Questions you miss will appear here.')
              : t(mode.summary)
          }
          to={`${base}/${mode.id}`}
        />
      ))}
      <ListRow
        icon="book"
        title={t('Topic drill')}
        subtitle={t('Pick a path or a single lesson and answer all of its questions.')}
        to={`${base}/topic`}
      />
    </Section>
  );
}
