import { useMemo } from 'react';
import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { formatSolveTime } from '../domain/stats';
import { readCompleted } from '../learn/courseProgress';
import { useAlgorithmProgress, useSolves } from '../ui/useRubik';
import { ALGORITHMS_PATH, TRAIN_PATH, targetPath } from './paths';
import {
  STAGES,
  computeRoadmap,
  routineFor,
  routineMinutes,
  type RoadmapAction,
  type RoadmapState,
} from './roadmap';

/** Translate text params (algorithm names) and leave numbers alone. */
function translateParams(params: RoadmapAction['params']) {
  return Object.fromEntries(
    Object.entries(params ?? {}).map(([k, v]) => [k, typeof v === 'string' ? t(v) : v]),
  );
}

function StageStatus({ stage, n }: { stage: number; n: number }) {
  if (n <= stage) return <Badge tone="success">{t('Done')}</Badge>;
  if (n === stage + 1) return <Badge tone="warning">{t('Up next')}</Badge>;
  return <Badge>{t('Later')}</Badge>;
}

function NextGap({ state }: { state: RoadmapState }) {
  const { toNext, next } = state;
  if (!toNext || !next) return null;
  if (toNext.kind === 'solves') {
    return (
      <p className="mt-2 type-subhead">
        {t('Time {need} solves to reach stage {n}. You have {have}.', {
          need: toNext.need,
          n: next.n,
          have: toNext.have,
        })}
      </p>
    );
  }
  if (toNext.needsAo12) {
    return (
      <p className="mt-2 type-subhead">
        {t('Stage {n} uses your average of 12, so you need 12 solves first.', { n: next.n })}
      </p>
    );
  }
  if (toNext.gapMs === null || toNext.gapMs === 0) return null;
  return (
    <p className="mt-2 type-subhead">
      {t('About {time} seconds to go for stage {n}.', {
        time: formatSolveTime(toNext.gapMs),
        n: next.n,
      })}
    </p>
  );
}

export function RoadmapScreen() {
  const solves = useSolves();
  const progress = useAlgorithmProgress();

  const state = useMemo(() => {
    if (!solves || !progress) return null;
    const learnedIds = new Set<string>();
    const learningIds = new Set<string>();
    for (const [id, status] of progress) (status === 'learned' ? learnedIds : learningIds).add(id);
    return computeRoadmap({
      solves: solves.map((s) => ({ timeMs: s.timeMs, penalty: s.penalty })),
      learnedIds,
      learningIds,
      completedChapters: readCompleted(),
    });
  }, [solves, progress]);

  return (
    <Screen title={t('Road to fast solving')} back={{ to: TRAIN_PATH, label: t('Drills') }}>
      {!state ? (
        <p className="px-1 type-subhead text-muted">{t('Loading…')}</p>
      ) : (
        <>
          <p className="px-1 type-subhead text-muted">
            {t(
              'Every cuber goes at their own pace. These stages are common milestones, not a schedule.',
            )}
          </p>

          <Card className="mt-4">
            <p className="type-footnote font-medium uppercase tracking-wide text-muted">
              {t('You are here')}
            </p>
            <h2 className="mt-1 type-title-2">
              {state.stage === 0
                ? t('Just starting')
                : t('Stage {n}: {title}', {
                    n: state.stage,
                    title: t(STAGES[state.stage - 1]?.title ?? ''),
                  })}
            </h2>
            <p className="mt-1 type-subhead text-muted">
              {t('{n} finished solves', { n: state.solveCount })}
              {state.currentAverage &&
                ` · ${state.currentAverage.label} ${formatSolveTime(state.currentAverage.ms)}`}
            </p>
            <div className="mt-3">
              <ProgressBar
                value={state.stage / STAGES.length}
                label={t('Stage {n} of {total}', { n: state.stage, total: STAGES.length })}
              />
            </div>
            <NextGap state={state} />
          </Card>

          <section className="mt-6" aria-labelledby="road-steps">
            <h2 id="road-steps" className="mb-2 px-1 type-headline">
              {t('Your next 3 steps')}
            </h2>
            <ul className="space-y-2">
              {state.actions.map((action) => (
                <li key={action.id}>
                  <Link
                    to={targetPath(action.target)}
                    className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-border bg-surface p-3 active:bg-accent-soft"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block break-words type-body font-medium">
                        {t(action.title, translateParams(action.params))}
                      </span>
                      <span className="block break-words type-subhead text-muted">
                        {t(action.detail)}
                      </span>
                    </span>
                    <Icon name="chevronRight" size={18} className="shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {state.next && (
            <Card className="mt-6">
              <h2 className="type-headline">
                {t('Next: stage {n}, {title}', { n: state.next.n, title: t(state.next.title) })}
              </h2>
              <p className="mt-1 type-subhead text-muted">{t(state.next.goal)}</p>
              <h3 className="mt-3 type-subhead font-semibold">{t('Learn')}</h3>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 type-subhead">
                {state.next.learn.map((x) => (
                  <li key={x}>{t(x)}</li>
                ))}
              </ul>
              <h3 className="mt-3 type-subhead font-semibold">{t('Practise')}</h3>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 type-subhead">
                {state.next.practise.map((x) => (
                  <li key={x}>{t(x)}</li>
                ))}
              </ul>
            </Card>
          )}

          <section className="mt-6" aria-labelledby="road-ladder">
            <h2 id="road-ladder" className="mb-2 px-1 type-headline">
              {t('The whole road')}
            </h2>
            <ol className="space-y-2">
              {STAGES.map((s) => (
                <li
                  key={s.n}
                  aria-current={s.n === state.stage ? 'step' : undefined}
                  className="rounded-2xl border border-border bg-surface p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 break-words type-body font-medium">
                      {s.n}. {t(s.title)}
                    </p>
                    <StageStatus stage={state.stage} n={s.n} />
                  </div>
                  <p className="mt-1 type-subhead text-muted">{t(s.goal)}</p>
                </li>
              ))}
            </ol>
          </section>

          <Card className="mt-6">
            <h2 className="type-headline">
              {t('A daily routine, about {n} minutes', {
                n: routineMinutes(routineFor(state.stage)),
              })}
            </h2>
            <p className="mt-1 type-subhead text-muted">
              {t('Short and regular beats long and rare. Skip a part if you are tired.')}
            </p>
            <ul className="mt-3 space-y-2">
              {routineFor(state.stage).map((part) => (
                <li key={part.title} className="flex gap-3">
                  <span className="w-14 shrink-0 type-subhead font-semibold tabular-nums">
                    {t('{n} min', { n: part.minutes })}
                  </span>
                  <span className="min-w-0">
                    <span className="block type-subhead font-medium">{t(part.title)}</span>
                    <span className="block type-subhead text-muted">{t(part.detail)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="mt-6">
            <h2 className="type-headline">{t('Your algorithms')}</h2>
            <p className="mt-1 type-subhead">
              {t('2-look OLL: {n} of {total} learned', {
                n: state.learned.oll,
                total: state.learned.ollTotal,
              })}
            </p>
            <p className="type-subhead">
              {t('2-look PLL: {n} of {total} learned', {
                n: state.learned.pll,
                total: state.learned.pllTotal,
              })}
            </p>
            <Link
              to={ALGORITHMS_PATH}
              className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-accent-soft px-4 type-headline text-accent"
            >
              {t('Open the algorithm list')}
            </Link>
          </Card>
        </>
      )}
    </Screen>
  );
}
