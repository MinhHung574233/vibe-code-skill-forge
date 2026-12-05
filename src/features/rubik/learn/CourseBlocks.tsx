import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { t } from '@/i18n/core';
import { applyAlgorithm, solvedCube } from '../domain/cube';
import { AlgorithmPlayer } from '../lab/AlgorithmPlayer';
import { CubeLab } from '../lab/CubeLab';
import { describeCube } from '../lab/cubeState';
import { CubeFigure } from '../lab/CubeView';
import { MoveText } from '../lab/MoveText';
import type { CourseBlock } from './types';

type CubeBlock = Extract<CourseBlock, { kind: 'cube' }>;
type TryBlock = Extract<CourseBlock, { kind: 'try' }>;

function CubePicture({ block }: { block: CubeBlock }) {
  const caption = t(block.caption);
  const cube = useMemo(
    () => (block.setup.trim() ? applyAlgorithm(solvedCube(), block.setup) : solvedCube()),
    [block.setup],
  );
  return (
    <figure className="m-0">
      {block.alg ? (
        <AlgorithmPlayer
          setup={block.setup}
          algorithm={block.alg}
          initialView={block.view === 'net' ? 'net' : '3d'}
        />
      ) : (
        <div className="rounded-2xl border border-border bg-surface p-3">
          <CubeFigure
            cube={cube}
            label={`${caption} ${describeCube(cube)}`}
            initialView={block.view === 'net' ? 'net' : '3d'}
          />
        </div>
      )}
      <figcaption className="mt-1 px-1 type-footnote text-muted">{caption}</figcaption>
    </figure>
  );
}

/** A challenge: reach the goal with the lab. A hint and, when the chapter has one, an answer. */
function TryChallenge({ block }: { block: TryBlock }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  return (
    <section aria-label={t('Try it')} className="rounded-2xl border-2 border-accent bg-surface p-3">
      <h3 className="type-headline">{t('Try it')}</h3>
      <p className="mt-1 type-body">{t(block.prompt)}</p>
      <CubeLab className="mt-3 border-0 p-0" compact setup={block.setup} goal={block.goal} />
      <div className="mt-2 flex flex-wrap gap-2">
        {block.hint && (
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={showHint}
            onClick={() => setShowHint((v) => !v)}
          >
            {showHint ? t('Hide the hint') : t('Show a hint')}
          </Button>
        )}
        {block.solution && (
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={showSolution}
            onClick={() => setShowSolution((v) => !v)}
          >
            {showSolution ? t('Hide the answer') : t('Show an answer')}
          </Button>
        )}
      </div>
      {showHint && block.hint && (
        <p className="mt-1 rounded-xl bg-accent-soft p-3 type-subhead">{t(block.hint)}</p>
      )}
      {showSolution && block.solution && (
        <div className="mt-2">
          <p className="type-subhead">{t('One way to do it. Tap a move to see what it means.')}</p>
          <MoveText moves={block.solution} label={t('An answer')} preview={false} />
        </div>
      )}
    </section>
  );
}

export function BlockView({ block }: { block: CourseBlock }) {
  switch (block.kind) {
    case 'p':
      return <p className="type-body">{t(block.text)}</p>;
    case 'tip':
      return (
        <p className="rounded-xl bg-accent-soft p-3 type-subhead">
          <span className="font-semibold">{t('Tip:')} </span>
          {t(block.text)}
        </p>
      );
    case 'list':
      return (
        <ul className="list-disc space-y-1 pl-5 type-body">
          {block.items.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
      );
    case 'cube':
      return <CubePicture block={block} />;
    case 'moves':
      return (
        <figure className="m-0">
          <MoveText moves={block.moves} help />
          {block.caption && (
            <figcaption className="mt-1 px-1 type-footnote text-muted">
              {t(block.caption)}
            </figcaption>
          )}
        </figure>
      );
    case 'try':
      return <TryChallenge block={block} />;
  }
}
