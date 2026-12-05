import { useMemo, useState, type ReactNode } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import {
  evaluateAnswer,
  exerciseGame,
  pointOfPt,
  type Answer,
  type Choice,
  type Evaluation,
  type Exercise,
} from '../domain/exercise';
import { GoBoard } from './GoBoard';
import { pointName } from './labels';
import { reasonText, resultLine } from './learnText';

interface ExerciseViewProps {
  exercise: Exercise;
  /** Called once, the first time the learner gets the exercise right. */
  onSolved: (exercise: Exercise) => void;
  /** Shown once the exercise is solved: the way on (a "Next step" button or link). */
  next: ReactNode;
}

const choiceLabel = (choice: Choice): string =>
  typeof choice === 'number' ? String(choice) : choice === 'black' ? t('Black') : t('White');

/**
 * One interactive exercise: the position, the goal, the answer controls for its kind, and feedback
 * from the rules engine with the reason. No timer and nothing to start or stop: the learner just
 * answers. A wrong answer says why and can be tried again at once.
 */
export function ExerciseView({ exercise, onSolved, next }: ExerciseViewProps) {
  const start = useMemo(() => exerciseGame(exercise).board, [exercise]);
  const size = start.size;
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [solved, setSolved] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const solutions = useMemo(() => {
    if (!('solutions' in exercise)) return new Set<number>();
    return new Set(exercise.solutions.map((s) => pointOfPt(size, s)));
  }, [exercise, size]);

  const targets = useMemo(
    () => (exercise.target ? new Set([pointOfPt(size, exercise.target)]) : undefined),
    [exercise, size],
  );

  const answer = (a: Answer) => {
    if (solved) return;
    const result = evaluateAnswer(exercise, a);
    setEvaluation(result);
    if (result.correct) {
      setSolved(true);
      onSolved(exercise);
    }
  };

  // After a wrong stone the learner sees what happened, then tries again.
  const stoneWasPlaced =
    exercise.kind === 'play' && evaluation !== null && !solved && evaluation.lastMove !== null;
  const board = evaluation?.board ?? start;
  const mode: 'play' | 'mark' | 'none' = solved
    ? 'none'
    : exercise.kind === 'tap-atari' || exercise.kind === 'tap-alive'
      ? 'mark'
      : exercise.kind === 'choose' || stoneWasPlaced
        ? 'none'
        : 'play';

  const rings = useMemo(() => {
    const out = new Set<number>(evaluation?.rings ?? []);
    if (revealed && !solved) for (const s of solutions) out.add(s);
    return out;
  }, [evaluation, revealed, solved, solutions]);

  const retry = () => {
    setEvaluation(null);
  };

  const showPass = exercise.kind === 'pass' || (exercise.kind === 'play' && exercise.allowPass);

  return (
    <div>
      <h2 className="mb-3 type-headline">{t(exercise.prompt)}</h2>

      <GoBoard
        board={board}
        label={t('{size} by {size} Go board', { size })}
        {...(targets ? { targets } : {})}
        highlights={rings}
        lastMove={evaluation?.lastMove ?? null}
        mode={mode}
        onPoint={(point) => answer({ kind: 'point', point })}
        pointLabel={(p) => pointName(size, p)}
      />
      {exercise.kind !== 'pass' && (exercise.kind !== 'choose' || exercise.target) && (
        <p className="mt-2 type-footnote text-muted">
          {exercise.target
            ? t('The triangle marks the stone this exercise is about.')
            : t('Tap the board to answer.')}
        </p>
      )}

      {exercise.kind === 'choose' && (
        <div
          role="group"
          aria-label={t('Choose your answer')}
          className="mt-4 grid grid-cols-2 gap-2"
        >
          {exercise.options.map((option) => (
            <Button
              key={String(option)}
              variant="secondary"
              disabled={solved}
              onClick={() => answer({ kind: 'choice', value: option })}
            >
              {choiceLabel(option)}
            </Button>
          ))}
        </div>
      )}

      {showPass && (
        <div className="mt-4">
          <Button
            fullWidth
            variant="secondary"
            disabled={solved}
            onClick={() => answer({ kind: 'pass' })}
          >
            {t('Pass')}
          </Button>
        </div>
      )}

      <div role="status" aria-live="polite" className="mt-4">
        {evaluation && solved && (
          <Card className="border-success">
            <p className="flex items-center gap-2 type-headline text-success">
              <Icon name="check" size={22} />
              {t('Correct!')}
            </p>
            <p className="mt-1 type-body">{t(exercise.explain)}</p>
            {evaluation.detail && (
              <p className="mt-2 type-subhead text-muted tabular-nums">
                {reasonText(evaluation.detail)}
              </p>
            )}
            {evaluation.result && (
              <p className="mt-2 type-subhead font-medium">{resultLine(evaluation.result)}</p>
            )}
          </Card>
        )}
        {evaluation && !solved && evaluation.reason && (
          <Card className="border-danger">
            <p className="flex items-center gap-2 type-headline text-danger">
              <Icon name="alert" size={22} />
              {t('Not quite')}
            </p>
            <p className="mt-1 type-body">{reasonText(evaluation.reason)}</p>
            {evaluation.detail && (
              <p className="mt-2 type-subhead text-muted tabular-nums">
                {reasonText(evaluation.detail)}
              </p>
            )}
          </Card>
        )}
        {hintShown && !solved && (
          <p className={cn('type-subhead text-muted', evaluation && 'mt-3')}>
            {t('Hint: {hint}', { hint: t(exercise.hint) })}
          </p>
        )}
        {revealed && !solved && solutions.size > 0 && (
          <p className="mt-3 type-subhead text-muted">
            {t('The ringed points are the answer. Tap one to finish this step.')}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {stoneWasPlaced && <Button onClick={retry}>{t('Try again')}</Button>}
        {solved && next}
        {!solved && !hintShown && (
          <Button variant="ghost" onClick={() => setHintShown(true)}>
            {t('Show a hint')}
          </Button>
        )}
        {!solved && !revealed && solutions.size > 0 && (
          <Button variant="ghost" onClick={() => setRevealed(true)}>
            {t('Show the answer')}
          </Button>
        )}
      </div>
    </div>
  );
}
