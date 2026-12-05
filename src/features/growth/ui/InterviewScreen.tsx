import { useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { getLanguage, t } from '@/i18n/core';
import {
  INTERVIEW_LEVELS,
  INTERVIEW_QUESTIONS,
  INTERVIEW_TOPICS,
  INTERVIEW_TRACKS,
  LEVEL_LABELS,
  TRACK_BLURBS,
  TRACK_LABELS,
  isInterviewTrack,
  questionById,
  questionsFor,
  type InterviewLevel,
  type InterviewQuestion,
  type InterviewTrack,
} from '../domain/interviewBank';

const BASE = '/practice/growth/interview';
const STORAGE_KEY = 'sf-growth-interview-done';
const KNOWN_IDS = new Set(INTERVIEW_QUESTIONS.map((q) => q.id));

/** Practised ids from this device. A blocked or corrupt store reads as "nothing practised yet". */
function readDone(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string' && KNOWN_IDS.has(x));
  } catch {
    return [];
  }
}

function writeDone(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // storage blocked or full: the mark still shows for this visit
  }
}

function usePracticed() {
  const [ids, setIds] = useState<string[]>(readDone);
  const toggle = (id: string) => {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
    setIds(next);
    writeDone(next);
  };
  const isDone = (id: string) => ids.includes(id);
  const countIn = (list: readonly InterviewQuestion[]) => list.filter((q) => isDone(q.id)).length;
  return { toggle, isDone, countIn };
}

function shuffled<T>(list: readonly T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = copy[i] as T;
    copy[i] = copy[j] as T;
    copy[j] = a;
  }
  return copy;
}

/** The sequence a question is opened from: the filtered list, or one shuffled run. */
interface Run {
  /** Questions in the order "Next question" follows. */
  ids: string[];
  /** The filtered list the run was started from (a new random run draws from it). */
  pool: string[];
  random: boolean;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((x) => typeof x === 'string');
}

function readRun(state: unknown, track: InterviewTrack): Run {
  if (typeof state === 'object' && state !== null) {
    const s = state as { ids?: unknown; pool?: unknown; random?: unknown };
    if (isStringArray(s.ids) && isStringArray(s.pool)) {
      return { ids: s.ids, pool: s.pool, random: s.random === true };
    }
  }
  const all = questionsFor(track).map((q) => q.id);
  return { ids: all, pool: all, random: false };
}

function counter(done: number, total: number): string {
  return t('{done} of {total} practised', { done, total });
}

function countLabel(n: number): string {
  return n === 1 ? t('{n} question', { n }) : t('{n} questions', { n });
}

function TrackPicker() {
  const { countIn } = usePracticed();
  return (
    <Screen
      title={t('Interview questions')}
      back={{ to: '/practice/growth', label: t('Career Growth') }}
    >
      <Section
        title={t('Choose a track')}
        footer={counter(countIn(INTERVIEW_QUESTIONS), INTERVIEW_QUESTIONS.length)}
      >
        {INTERVIEW_TRACKS.map((track) => (
          <ListRow
            key={track}
            title={t(TRACK_LABELS[track])}
            subtitle={t(TRACK_BLURBS[track])}
            to={`${BASE}/${track}`}
            accessory={
              <span className="shrink-0 type-subhead text-muted">
                {countLabel(questionsFor(track).length)}
              </span>
            }
          />
        ))}
      </Section>
    </Screen>
  );
}

function QuestionRow({
  question,
  done,
  run,
}: {
  question: InterviewQuestion;
  done: boolean;
  run: Run;
}) {
  return (
    <Link
      to={`${BASE}/${question.track}/${question.id}`}
      state={run}
      className="flex min-h-[56px] w-full items-center gap-3 px-4 py-2.5 text-left active:bg-accent-soft"
    >
      <span className="min-w-0 flex-1">
        <span className="block break-words type-body">{t(question.question)}</span>
        <span className="block break-words type-subhead text-muted">
          {t(question.topic)} · {t(LEVEL_LABELS[question.level])}
        </span>
      </span>
      {done ? (
        <span className="flex shrink-0 items-center text-success">
          <Icon name="check" size={20} />
          <span className="sr-only">{t('Practised')}</span>
        </span>
      ) : null}
      <Icon name="chevronRight" size={18} className="shrink-0 text-muted" />
    </Link>
  );
}

function TrackList({ track }: { track: InterviewTrack }) {
  const navigate = useNavigate();
  const { isDone, countIn } = usePracticed();
  const [topic, setTopic] = useState<string | null>(null);
  const [level, setLevel] = useState<InterviewLevel | null>(null);

  const all = questionsFor(track);
  const list = all.filter(
    (q) => (topic === null || q.topic === topic) && (level === null || q.level === level),
  );
  const ids = list.map((q) => q.id);
  const run: Run = { ids, pool: ids, random: false };

  const startRandom = () => {
    const order = shuffled(ids);
    const first = order[0];
    if (first === undefined) return;
    void navigate(`${BASE}/${track}/${first}`, { state: { ids: order, pool: ids, random: true } });
  };

  return (
    <Screen title={t(TRACK_LABELS[track])} back={{ to: BASE, label: t('Interview questions') }}>
      <p className="type-subhead text-muted">{counter(countIn(all), all.length)}</p>

      <div role="group" aria-label={t('Topic')} className="mt-3 flex flex-wrap gap-2">
        <Chip selected={topic === null} onClick={() => setTopic(null)}>
          {t('All')}
        </Chip>
        {INTERVIEW_TOPICS[track].map((name) => (
          <Chip
            key={name}
            selected={topic === name}
            onClick={() => setTopic(topic === name ? null : name)}
          >
            {t(name)}
          </Chip>
        ))}
      </div>
      <div role="group" aria-label={t('Level')} className="mt-3 flex flex-wrap gap-2">
        <Chip selected={level === null} onClick={() => setLevel(null)}>
          {t('All')}
        </Chip>
        {INTERVIEW_LEVELS.map((value) => (
          <Chip
            key={value}
            selected={level === value}
            onClick={() => setLevel(level === value ? null : value)}
          >
            {t(LEVEL_LABELS[value])}
          </Chip>
        ))}
      </div>

      <div className="mt-4">
        <Button variant="secondary" size="sm" disabled={list.length === 0} onClick={startRandom}>
          <Icon name="refresh" size={18} />
          {t('Random question')}
        </Button>
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon="search"
          title={t('No questions match these filters.')}
          description={t('Showing {n} of {total} questions', { n: 0, total: all.length })}
        />
      ) : (
        <Section
          footer={t('Showing {n} of {total} questions', { n: list.length, total: all.length })}
        >
          {list.map((q) => (
            <QuestionRow key={q.id} question={q} done={isDone(q.id)} run={run} />
          ))}
        </Section>
      )}
    </Screen>
  );
}

function AnswerPanel({ question }: { question: InterviewQuestion }) {
  const label = 'type-footnote font-medium uppercase tracking-wide text-muted';
  return (
    <Card className="mt-4 space-y-4">
      <section aria-labelledby="iv-strong">
        <h3 id="iv-strong" className={label}>
          {t('A strong answer covers')}
        </h3>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          {question.strong.map((point) => (
            <li key={point} className="break-words type-body">
              {t(point)}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="iv-pitfall">
        <h3 id="iv-pitfall" className={label}>
          {t('Typical weak answer')}
        </h3>
        <p className="mt-1 break-words type-body">{t(question.pitfall)}</p>
      </section>
      {question.followUp ? (
        <section aria-labelledby="iv-follow">
          <h3 id="iv-follow" className={label}>
            {t('Follow-up to expect')}
          </h3>
          <p className="mt-1 break-words type-body">{t(question.followUp)}</p>
        </section>
      ) : null}
    </Card>
  );
}

function QuestionView({ question, run }: { question: InterviewQuestion; run: Run }) {
  const navigate = useNavigate();
  const { isDone, toggle, countIn } = usePracticed();
  const [revealed, setRevealed] = useState(false);

  const track = question.track;
  const done = isDone(question.id);
  const index = run.ids.indexOf(question.id);
  const nextId = index >= 0 ? run.ids[index + 1] : undefined;
  const atEnd = index >= 0 && nextId === undefined;
  const others = run.pool.filter((id) => id !== question.id);

  const go = (id: string, next: Run) => {
    void navigate(`${BASE}/${track}/${id}`, { state: next });
  };
  const next = () => {
    if (nextId !== undefined) go(nextId, run);
  };
  const random = () => {
    const order = shuffled(others);
    const first = order[0];
    if (first !== undefined) go(first, { ids: order, pool: run.pool, random: true });
  };

  return (
    <Screen
      title={t('Interview questions')}
      back={{ to: `${BASE}/${track}`, label: t(TRACK_LABELS[track]) }}
    >
      {index >= 0 ? (
        <p className="type-subhead text-muted">
          {run.random
            ? t('Random run: question {n} of {total}', { n: index + 1, total: run.ids.length })
            : t('Question {n} of {total}', { n: index + 1, total: run.ids.length })}
        </p>
      ) : null}
      <p className="mt-1 type-footnote font-medium uppercase tracking-wide text-muted">
        {t(question.topic)} · {t(LEVEL_LABELS[question.level])}
      </p>
      <h2 className="mt-2 break-words type-title-2">{t(question.question)}</h2>
      {getLanguage() === 'vi' ? (
        <p lang="en" className="mt-2 break-words type-subhead text-muted">
          {question.question}
        </p>
      ) : null}

      {revealed ? (
        <AnswerPanel question={question} />
      ) : (
        <div className="mt-5 space-y-2">
          <p className="type-subhead text-muted">
            {t('Think about your own answer first, then check it.')}
          </p>
          <Button fullWidth onClick={() => setRevealed(true)}>
            {t('Show what a strong answer covers')}
          </Button>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button
          variant={done ? 'primary' : 'secondary'}
          size="sm"
          aria-pressed={done}
          onClick={() => toggle(question.id)}
        >
          {done ? <Icon name="check" size={18} /> : null}
          {t('Mark as practised')}
        </Button>
        <Button variant="secondary" size="sm" disabled={nextId === undefined} onClick={next}>
          {t('Next question')}
        </Button>
        <Button variant="secondary" size="sm" disabled={others.length === 0} onClick={random}>
          <Icon name="refresh" size={18} />
          {t('Random question')}
        </Button>
      </div>
      {atEnd ? (
        <p className="mt-3 type-subhead text-muted">
          {run.random
            ? t('You have been through every question in this run.')
            : t('That was the last question in this list.')}
        </p>
      ) : null}
      <p className="mt-4 type-subhead text-muted">
        {counter(countIn(questionsFor(track)), questionsFor(track).length)}
      </p>
    </Screen>
  );
}

function TrackRoute() {
  const { track } = useParams();
  if (!isInterviewTrack(track)) return <Navigate to={BASE} replace />;
  return <TrackList track={track} />;
}

function QuestionRoute() {
  const { track, id } = useParams();
  const { state } = useLocation() as { state: unknown };
  if (!isInterviewTrack(track)) return <Navigate to={BASE} replace />;
  const question = id === undefined ? undefined : questionById(id);
  if (!question || question.track !== track) return <Navigate to={`${BASE}/${track}`} replace />;
  return <QuestionView key={question.id} question={question} run={readRun(state, track)} />;
}

/** Interview question banks, mounted at `practice/growth/interview/*`. */
export function InterviewScreen() {
  return (
    <Routes>
      <Route index element={<TrackPicker />} />
      <Route path=":track" element={<TrackRoute />} />
      <Route path=":track/:id" element={<QuestionRoute />} />
    </Routes>
  );
}
