import { Fragment, useEffect, useMemo, useState } from 'react';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import {
  applyAlgorithm,
  applyMove,
  invertAlgorithm,
  parseAlgorithm,
  solvedCube,
  type Cube,
} from '../domain/cube';
import { CubeFigure } from './CubeView';
import { CHIP_BASE } from './MoveText';
import { describeMove, parseToken, tokenize } from './notation';

export interface AlgorithmPlayerProps {
  /** Moves applied to a solved cube first, to build the starting picture. May be empty. */
  setup?: string;
  /** The algorithm to step through. */
  algorithm: string;
  title?: string;
  initialView?: 'net' | 'iso' | '3d';
  className?: string;
}

const STEP_MS = 1000;

const CTL =
  'inline-flex min-h-[44px] items-center justify-center rounded-xl px-1 type-subhead font-semibold active:opacity-70 disabled:opacity-40';

/** The cube after `setup`, then the first `step` moves of the algorithm. */
export function cubeAtStep(setup: string, algorithm: string, step: number): Cube {
  const start = setup.trim() ? applyAlgorithm(solvedCube(), setup) : solvedCube();
  const moves = parseAlgorithm(algorithm) ?? [];
  return moves.slice(0, step).reduce(applyMove, start);
}

/**
 * Shows a cube that starts solved plus `setup`, and steps through `algorithm` one move at a
 * time (Previous / Next / Play / Start over) while the current move is highlighted.
 */
export function AlgorithmPlayer({
  setup = '',
  algorithm,
  title,
  initialView = '3d',
  className,
}: AlgorithmPlayerProps) {
  const tokens = useMemo(() => tokenize(algorithm), [algorithm]);
  const valid = useMemo(
    () => parseAlgorithm(algorithm) !== null && (!setup.trim() || parseAlgorithm(setup) !== null),
    [algorithm, setup],
  );
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = tokens.length;

  // Which move just happened, so the 3D cube can animate it: one step forward plays that move,
  // one step back plays its inverse, any other jump shows the new state at once. Adjusting state
  // while rendering is the React way to derive this from the previous step.
  const [tracked, setTracked] = useState<{
    step: number;
    move?: { name: string; key: number };
  }>({ step: 0 });
  if (tracked.step !== step) {
    const key = (tracked.move?.key ?? 0) + 1;
    const forward = step === tracked.step + 1 ? tokens[step - 1] : undefined;
    const back = step === tracked.step - 1 ? tokens[step] : undefined;
    setTracked({
      step,
      ...(forward
        ? { move: { name: forward, key } }
        : back
          ? { move: { name: invertAlgorithm(back), key } }
          : { move: { name: '', key } }),
    });
  }

  // Playing stops by itself on the last move: `running` is derived, so no state is set here.
  const running = playing && step < total;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setStep((s) => Math.min(total, s + 1)), STEP_MS);
    return () => window.clearInterval(id);
  }, [running, total]);

  const cube = useMemo(
    () => (valid ? cubeAtStep(setup, algorithm, step) : solvedCube()),
    [valid, setup, algorithm, step],
  );

  if (!valid) {
    return (
      <p role="alert" className="type-subhead text-danger">
        {t('This algorithm could not be read.')}
      </p>
    );
  }

  const current = step > 0 ? (tokens[step - 1] ?? '') : '';
  const status =
    step === 0
      ? t('Start. The cube before the first move.')
      : t('Move {n} of {total}: {move}. {what}', {
          n: step,
          total,
          move: current,
          what: describeMove(current)[0] ?? '',
        });
  const label =
    step === 0
      ? t('The cube before the first move of {algorithm}', { algorithm })
      : t('The cube after move {n} of {total}', { n: step, total });

  const togglePlay = () => {
    if (running) {
      setPlaying(false);
      return;
    }
    if (step >= total) setStep(0);
    setPlaying(true);
  };

  return (
    <section className={cn('rounded-2xl border border-border bg-surface p-3', className)}>
      {title && <h3 className="mb-2 type-headline">{title}</h3>}
      <CubeFigure cube={cube} label={label} initialView={initialView} move={tracked.move} />

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={t('Moves')}>
        {tokens.map((token, i) => {
          const isCurrent = step === i + 1;
          const done = step > i + 1;
          return (
            <Fragment key={i}>
              {i > 0 ? ' ' : null}
              <button
                type="button"
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={t('Go to move {n}: {move}', { n: i + 1, move: token })}
                onClick={() => {
                  setPlaying(false);
                  setStep(i + 1);
                }}
                className={cn(
                  CHIP_BASE,
                  isCurrent
                    ? 'border-accent bg-accent text-on-accent'
                    : done
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-border bg-surface text-text',
                )}
              >
                {token}
              </button>
            </Fragment>
          );
        })}
      </div>

      <p role="status" className="mt-2 type-subhead">
        {status}
      </p>
      <p className="type-footnote text-muted">{t('Step {n} of {total}', { n: step, total })}</p>

      <div className="mt-2 grid grid-cols-4 gap-2">
        <button
          type="button"
          className={cn(CTL, 'bg-accent-soft text-accent')}
          disabled={step === 0}
          onClick={() => {
            setPlaying(false);
            setStep((s) => Math.max(0, s - 1));
          }}
        >
          {t('Previous')}
        </button>
        <button
          type="button"
          className={cn(CTL, 'bg-accent text-on-accent')}
          disabled={step >= total}
          onClick={() => {
            setPlaying(false);
            setStep((s) => Math.min(total, s + 1));
          }}
        >
          {t('Next')}
        </button>
        <button
          type="button"
          className={cn(CTL, 'bg-accent-soft text-accent')}
          onClick={togglePlay}
        >
          {running ? t('Pause') : t('Play')}
        </button>
        <button
          type="button"
          className={cn(CTL, 'bg-transparent text-accent')}
          disabled={step === 0}
          onClick={() => {
            setPlaying(false);
            setStep(0);
          }}
        >
          {t('Reset')}
        </button>
      </div>
      {tokens.some((token) => parseToken(token)?.kind !== 'face') && (
        <p className="mt-2 type-footnote text-muted">
          {t('Some moves turn the whole cube or the middle. The picture shows the result.')}
        </p>
      )}
    </section>
  );
}
