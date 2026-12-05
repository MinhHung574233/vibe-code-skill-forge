import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { t } from '@/i18n/core';
import type { AlgorithmDef } from '../domain/algorithms';
import { MoveText } from '../lab/MoveText';
import { randomCase, type LastLayerCase } from './cases';
import { TRAIN_PATH } from './paths';
import { CasePicture, DrillHeading, PoolPicker, useDrillPool } from './parts';

type Angle = 'any' | 'standard';

function Round({ pool, angle }: { pool: readonly AlgorithmDef[]; angle: Angle }) {
  const [current, setCurrent] = useState<LastLayerCase>(() =>
    randomCase(pool, Math.random, undefined, angle === 'any'),
  );
  const [revealed, setRevealed] = useState(false);
  const [count, setCount] = useState(1);

  const next = () => {
    setCurrent(randomCase(pool, Math.random, current.alg.id, angle === 'any'));
    setRevealed(false);
    setCount((n) => n + 1);
  };

  return (
    <Card className="mt-4">
      <div className="flex items-center justify-between gap-2">
        <DrillHeading>{t('Case')}</DrillHeading>
        <p className="type-footnote text-muted">{t('Case {n} this round', { n: count })}</p>
      </div>
      <CasePicture diagram={current.diagram} />

      <ol className="mt-1 list-decimal space-y-3 pl-5 type-subhead">
        <li>{t('Start with a solved cube: yellow on top, green in front.')}</li>
        <li>
          {t('Do these moves to make the case:')}
          <div className="mt-2">
            <MoveText moves={current.setup} label={t('Setup moves')} />
          </div>
        </li>
        <li>{t('Look at the top layer and solve it with the algorithm you know.')}</li>
      </ol>

      <div aria-live="polite" className="mt-3">
        {revealed ? (
          <div className="rounded-xl bg-accent-soft p-3">
            <p className="type-headline">{t(current.alg.name)}</p>
            <p className="mt-1 type-subhead text-muted">{t(current.alg.recognise)}</p>
            <div className="mt-2">
              <MoveText moves={current.solution} label={t('Solution moves')} />
            </div>
            <p className="mt-2 type-footnote text-muted">
              {t(
                'The cube is solved again afterwards. Hold it yellow on top and green in front before the next case.',
              )}
            </p>
          </div>
        ) : (
          <Button variant="secondary" fullWidth onClick={() => setRevealed(true)}>
            {t('Show the solution')}
          </Button>
        )}
      </div>

      <Button fullWidth className="mt-3" onClick={next}>
        {t('Next case')}
      </Button>
    </Card>
  );
}

export function LastLayerScreen() {
  const drill = useDrillPool('mine');
  const [angle, setAngle] = useState<Angle>('any');
  return (
    <Screen title={t('Last-layer trainer')} back={{ to: TRAIN_PATH, label: t('Drills') }}>
      <p className="px-1 type-subhead text-muted">
        {t(
          'Make a last-layer case on your own cube, then solve it. The solution stays hidden until you ask.',
        )}
      </p>
      <div className="mt-3 space-y-2">
        <PoolPicker pool={drill} />
        <SegmentedControl
          label={t('Case angle')}
          value={angle}
          onChange={setAngle}
          options={[
            { value: 'any', label: t('Any angle') },
            { value: 'standard', label: t('Standard angle') },
          ]}
        />
      </div>
      {!drill.loading && <Round key={`${drill.key}|${angle}`} pool={drill.pool} angle={angle} />}
    </Screen>
  );
}
