import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { loadCountProgress, recordCountAnswer } from '../data/practiceStore';
import { BLACK, WHITE } from '../domain/board';
import { formatMargin } from '../domain/scoring';
import {
  COUNT_POSITIONS,
  answerOptions,
  countBoard,
  isRightAnswer,
  nextCountPosition,
  solveCount,
  type CountOption,
  type CountPosition,
} from '../domain/countPractice';
import { GoBoard, type PointMark } from './GoBoard';
import { useGoContext } from './hooks';
import { pointName } from './labels';

const optionText = (option: CountOption): string =>
  option.winner === 'black'
    ? t('Black wins by {margin} points', { margin: option.margin })
    : t('White wins by {margin} points', { margin: option.margin });

/**
 * Count the score: a finished-looking position, and one tap for "who wins and by how many points".
 * The answer is checked by the real area-scoring module with the komi the app uses. Nothing to
 * start or stop, no timer: a wrong answer is explained and can be tried again.
 */
export function CountScreen() {
  const { base } = useGoContext();
  const [progress, setProgress] = useState(loadCountProgress);
  const [position, setPosition] = useState<CountPosition>(() =>
    nextCountPosition(new Set(loadCountProgress().solved)),
  );
  return (
    <Screen title={t('Count the score')} back={{ to: base, label: t('Go') }}>
      <CountPositionView
        // keyed so each position starts clean
        key={position.id}
        position={position}
        solvedCount={progress.solved.length}
        onAnswered={(correct) => {
          recordCountAnswer(position.id, correct);
          setProgress(loadCountProgress());
        }}
        onNext={() =>
          setPosition(nextCountPosition(new Set(loadCountProgress().solved), position.id))
        }
      />
    </Screen>
  );
}

function CountPositionView({
  position,
  solvedCount,
  onAnswered,
  onNext,
}: {
  position: CountPosition;
  solvedCount: number;
  onAnswered: (correct: boolean) => void;
  onNext: () => void;
}) {
  const board = useMemo(() => countBoard(position), [position]);
  const size = board.size;
  const options = useMemo(() => answerOptions(position), [position]);
  const solution = useMemo(() => solveCount(position), [position]);
  const [chosen, setChosen] = useState<CountOption | null>(null);
  const [correct, setCorrect] = useState(false);
  const [shown, setShown] = useState(false);

  const answer = (option: CountOption) => {
    if (correct) return;
    const right = isRightAnswer(position, option);
    setChosen(option);
    setCorrect(right);
    onAnswered(right);
  };

  const revealed = correct || shown;
  const marks = useMemo(() => {
    if (!revealed) return undefined;
    const out = new Map<number, PointMark>();
    for (let p = 0; p < board.cells.length; p++) {
      if (board.get(p) !== 0) continue;
      if (solution.score.owner[p] === BLACK) out.set(p, 'black-area');
      else if (solution.score.owner[p] === WHITE) out.set(p, 'white-area');
    }
    return out;
  }, [revealed, board, solution]);

  const score = solution.score;
  const index = COUNT_POSITIONS.findIndex((p) => p.id === position.id) + 1;

  return (
    <div>
      <p className="type-subhead text-muted tabular-nums">
        {t('Position {n} of {total}', { n: index, total: COUNT_POSITIONS.length })} ·{' '}
        {t('{solved} of {total} solved', { solved: solvedCount, total: COUNT_POSITIONS.length })}
      </p>
      <h2 className="mt-1 mb-3 type-headline">
        {t('Area scoring, komi {komi}. Who wins, and by how many points?', { komi: position.komi })}
      </h2>

      <GoBoard
        board={board}
        label={t('{size} by {size} Go board', { size })}
        {...(marks ? { marks } : {})}
        mode="none"
        pointLabel={(p) => pointName(size, p)}
      />
      <p className="mt-2 type-footnote text-muted">
        {t(
          'Count each side: its stones plus the empty points only it touches. Points that touch both colours count for nobody. White also gets the komi.',
        )}
      </p>

      <div
        role="group"
        aria-label={t('Choose your answer')}
        className="mt-4 grid grid-cols-1 gap-2"
      >
        {options.map((option) => (
          <Button
            key={`${option.winner}-${option.margin}`}
            variant="secondary"
            disabled={correct}
            aria-pressed={chosen === option}
            onClick={() => answer(option)}
          >
            {optionText(option)}
          </Button>
        ))}
      </div>

      <div role="status" aria-live="polite" className="mt-4">
        {chosen && correct && (
          <Card className="border-success">
            <p className="flex items-center gap-2 type-headline text-success">
              <Icon name="check" size={22} />
              {t('Correct!')}
            </p>
            <p className="mt-1 type-body">
              {t('{winner} wins by {margin} points ({text})', {
                winner: solution.winner === 'black' ? t('Black') : t('White'),
                margin: solution.margin,
                text: formatMargin(solution.winner === 'black' ? BLACK : WHITE, solution.margin),
              })}
            </p>
          </Card>
        )}
        {chosen && !correct && (
          <Card className="border-danger">
            <p className="flex items-center gap-2 type-headline text-danger">
              <Icon name="alert" size={22} />
              {t('Not quite')}
            </p>
            <p className="mt-1 type-body">
              {t(
                'Count again: stones plus the empty points only one side touches, then add the komi to White.',
              )}
            </p>
          </Card>
        )}
      </div>

      {revealed && (
        <Card className="mt-4" role="region" aria-labelledby="count-table">
          <table className="w-full type-subhead tabular-nums">
            <caption id="count-table" className="mb-2 text-left type-headline">
              {t('The count')}
            </caption>
            <thead>
              <tr className="text-left text-muted">
                <th className="font-medium">{t('Area scoring')}</th>
                <th className="text-right font-medium">{t('Stones')}</th>
                <th className="text-right font-medium">{t('Territory')}</th>
                <th className="text-right font-medium">{t('Total')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="text-left font-medium">
                  {t('Black')}
                </th>
                <td className="text-right">{score.blackStones}</td>
                <td className="text-right">{score.blackTerritory}</td>
                <td className="text-right">{score.black}</td>
              </tr>
              <tr>
                <th scope="row" className="text-left font-medium">
                  {t('White (+{komi} komi)', { komi: score.komi })}
                </th>
                <td className="text-right">{score.whiteStones}</td>
                <td className="text-right">{score.whiteTerritory}</td>
                <td className="text-right">{score.white + score.komi}</td>
              </tr>
            </tbody>
          </table>
          {score.neutral > 0 && (
            <p className="mt-2 type-footnote text-muted">
              {t('{n} points touch both colours and count for nobody.', { n: score.neutral })}
            </p>
          )}
        </Card>
      )}

      <div className="mt-4 flex flex-col gap-2">
        {correct && <Button onClick={onNext}>{t('Next position')}</Button>}
        {!correct && !shown && chosen && (
          <Button variant="ghost" onClick={() => setShown(true)}>
            {t('Show the count')}
          </Button>
        )}
        {!correct && (
          <Button variant="ghost" onClick={onNext}>
            {t('Skip this one')}
          </Button>
        )}
      </div>
    </div>
  );
}
