import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { t } from '@/i18n/core';
import { applyScramble } from '../domain/cube';
import { MoveText } from '../lab/MoveText';
import { CubeNet } from '../ui/cubeDrawing';
import { crossTarget, makeCrossPuzzle, type CrossPuzzle } from './crossSolver';
import { TRAIN_PATH } from './paths';
import { DrillHeading } from './parts';

type Level = 'relaxed' | 'challenge';

type Tally = {
  within: number;
  total: number;
};

function Round({ level }: { level: Level }) {
  const [puzzle, setPuzzle] = useState<CrossPuzzle>(() => makeCrossPuzzle());
  const [revealed, setRevealed] = useState(false);
  const [showCube, setShowCube] = useState(false);
  const [tally, setTally] = useState<Tally>({ within: 0, total: 0 });
  const target = crossTarget(puzzle, level);
  const cube = useMemo(() => applyScramble(puzzle.scramble), [puzzle.scramble]);

  const another = (withinTarget: boolean | null) => {
    if (withinTarget !== null) {
      setTally((s) => ({ within: s.within + (withinTarget ? 1 : 0), total: s.total + 1 }));
    }
    setPuzzle(makeCrossPuzzle());
    setRevealed(false);
    setShowCube(false);
  };

  return (
    <>
      <Card className="mt-4">
        <DrillHeading>{t('Scramble')}</DrillHeading>
        <div className="mt-2">
          <MoveText moves={puzzle.scramble} label={t('Scramble moves')} preview={false} />
        </div>
        <ol className="mt-3 list-decimal space-y-2 pl-5 type-subhead">
          <li>{t('Hold the cube with white on top and green in front, and do the scramble.')}</li>
          <li>
            {t('Flip the cube over so white is on the bottom. Green stays in front.')}
            <MoveText moves="z2" label={t('Flip the cube')} className="mt-1" />
          </li>
          <li>
            {t(
              'Plan the cross before you move. About 15 seconds is plenty, and there is no timer here.',
            )}
          </li>
        </ol>
        <p className="mt-3 type-headline" aria-live="polite">
          {t('Target: {n} moves or fewer', { n: target })}
        </p>
        <div className="mt-2">
          <Button
            variant="ghost"
            size="sm"
            className="-ml-4"
            onClick={() => setShowCube((v) => !v)}
          >
            {showCube ? t('Hide cube') : t('Show cube')}
          </Button>
          {showCube && (
            <CubeNet
              cube={cube}
              label={t('The cube after the scramble {scramble}', { scramble: puzzle.scramble })}
            />
          )}
        </div>
      </Card>

      <Card className="mt-3">
        <div aria-live="polite">
          {revealed ? (
            <>
              <p className="type-headline">
                {t('Shortest solution: {n} moves', { n: puzzle.length })}
              </p>
              <div className="mt-2">
                <MoveText moves={puzzle.shortest} label={t('Shortest cross solution')} />
              </div>
              <p className="mt-2 type-footnote text-muted">
                {t(
                  'These moves are for the flipped cube, white on the bottom. Your own cross can differ and still be right.',
                )}
              </p>
            </>
          ) : (
            <Button variant="secondary" fullWidth onClick={() => setRevealed(true)}>
              {t('Show the shortest solution')}
            </Button>
          )}
        </div>
      </Card>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button onClick={() => another(true)}>
          {t('I did it in {n} or fewer', { n: target })}
        </Button>
        <Button variant="secondary" onClick={() => another(false)}>
          {t('I needed more moves')}
        </Button>
      </div>
      <Button variant="ghost" fullWidth className="mt-1" onClick={() => another(null)}>
        {t('Skip to a new scramble')}
      </Button>
      <p className="mt-2 px-1 text-center type-subhead text-muted" aria-live="polite">
        {t('{within} of {total} within the target this round', tally)}
      </p>
    </>
  );
}

export function CrossTrainerScreen() {
  const [level, setLevel] = useState<Level>('relaxed');
  return (
    <Screen title={t('Cross trainer')} back={{ to: TRAIN_PATH, label: t('Drills') }}>
      <p className="px-1 type-subhead text-muted">
        {t(
          'Solve the white cross on your own cube in as few moves as you can. Every cross can be solved in 8 moves or fewer.',
        )}
      </p>
      <div className="mt-3">
        <SegmentedControl
          label={t('Target')}
          value={level}
          onChange={setLevel}
          options={[
            { value: 'relaxed', label: t('Up to 8 moves') },
            { value: 'challenge', label: t('Shortest + 1') },
          ]}
        />
      </div>
      <Round key={level} level={level} />
    </Screen>
  );
}
