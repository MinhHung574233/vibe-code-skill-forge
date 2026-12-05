import { useCallback, useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import {
  findPassage,
  pickPassage,
  READING_PASSAGES,
  readingMinutes,
  readingQuestions,
  type ReadingLevel,
  type ReadingPassage,
} from '../domain/reading';
import { ExerciseRunner } from './ExerciseRunner';

const BASE = '/practice/english/reading';
const DONE_KEY = 'sf-english-reading-done';
const englishHome = () => ({ to: '/practice/english', label: t('English') });

/** Passages finished before on this device. A convenience only: blocked storage means none. */
function loadDone(): Set<string> {
  try {
    const raw = window.localStorage.getItem(DONE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

function markDone(passageId: string): void {
  try {
    const done = loadDone();
    if (done.has(passageId)) return;
    done.add(passageId);
    window.localStorage.setItem(DONE_KEY, JSON.stringify([...done]));
  } catch {
    /* storage blocked or full: the marker is optional */
  }
}

const LEVEL_LABEL: Record<ReadingLevel, string> = {
  A2: 'A2 · easier',
  B1: 'B1 · medium',
  B2: 'B2 · harder',
};

const ROW =
  'flex min-h-[44px] w-full items-center gap-3 rounded-2xl border border-border bg-surface p-4 text-left shadow-[var(--shadow-card)] active:opacity-60';

function ReadingList() {
  const navigate = useNavigate();
  const [done] = useState(loadDone);
  const finished = READING_PASSAGES.filter((p) => done.has(p.id)).length;

  return (
    <Screen title={t('Reading')} back={englishHome()}>
      <p className="px-1 type-body text-muted">
        {t('Read a short text from work, then answer four questions. There is no timer.')}
      </p>
      <p className="mt-1 px-1 type-footnote text-muted">
        {t('{done} of {total} texts finished', { done: finished, total: READING_PASSAGES.length })}
      </p>

      <button
        type="button"
        className={`${ROW} mt-3`}
        onClick={() => void navigate(`${BASE}/${pickPassage().id}`)}
      >
        <span className="min-w-0 flex-1">
          <span className="block type-headline">{t('Random passage')}</span>
          <span className="mt-0.5 block type-subhead text-muted">
            {t('Pick a text for me. Medium level comes up most often.')}
          </span>
        </span>
        <Icon name="chevronRight" size={18} className="text-muted" />
      </button>

      <section aria-labelledby="reading-all" className="mt-5">
        <h2 id="reading-all" className="px-1 type-headline">
          {t('All passages')}
        </h2>
        <ul className="mt-2 space-y-2">
          {READING_PASSAGES.map((passage) => (
            <li key={passage.id}>
              <Link to={`${BASE}/${passage.id}`} className={ROW}>
                <span className="min-w-0 flex-1">
                  <span className="block type-headline">{t(passage.title)}</span>
                  <span className="mt-0.5 block type-subhead text-muted">
                    {t(passage.genre)} · {t(LEVEL_LABEL[passage.level])} ·{' '}
                    {t('{n} min read', { n: readingMinutes(passage) })}
                  </span>
                </span>
                {done.has(passage.id) && <Badge tone="success">{t('Done')}</Badge>}
                <Icon name="chevronRight" size={18} className="text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Screen>
  );
}

/** Rendered by the runner's summary, i.e. only once the four questions are finished. */
function MarkDone({ passageId }: { passageId: string }) {
  useEffect(() => {
    markDone(passageId);
  }, [passageId]);
  return null;
}

function PassageRun({ passage }: { passage: ReadingPassage }) {
  const build = useCallback(() => readingQuestions(passage.id), [passage.id]);
  return (
    <ExerciseRunner
      mode="reading"
      title={t(passage.title)}
      build={build}
      back={{ to: BASE, label: t('Reading') }}
      summary={() => <MarkDone passageId={passage.id} />}
    />
  );
}

function PassageRoute() {
  const { passageId = '' } = useParams();
  const passage = findPassage(passageId);
  if (!passage) {
    return (
      <Screen title={t('Reading')} back={englishHome()}>
        <Card>
          <p className="type-headline">{t('This text was not found.')}</p>
          <p className="mt-1 type-subhead text-muted">
            <Link to={BASE} className="text-accent">
              {t('Choose another text from the reading list.')}
            </Link>
          </p>
        </Card>
      </Screen>
    );
  }
  return <PassageRun key={passage.id} passage={passage} />;
}

/** Reading comprehension, mounted at `practice/english/reading/*`: the list, then one text at a time. */
export function ReadingScreen() {
  return (
    <Routes>
      <Route index element={<ReadingList />} />
      <Route path=":passageId" element={<PassageRoute />} />
    </Routes>
  );
}
