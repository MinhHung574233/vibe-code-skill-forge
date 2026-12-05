import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import type { AlgorithmDef } from '../domain/algorithms';
import { MoveText } from '../lab/MoveText';
import { makeRecognitionQuestion, type RecognitionQuestion } from './cases';
import { TRAIN_PATH } from './paths';
import { CasePicture, DrillHeading, PoolPicker, useDrillPool } from './parts';

type Tally = {
  right: number;
  total: number;
};

/** One question after another. Remounted (by `key`) when the algorithm pool changes. */
function Round({ pool }: { pool: readonly AlgorithmDef[] }) {
  const [question, setQuestion] = useState<RecognitionQuestion>(() =>
    makeRecognitionQuestion(pool),
  );
  const [picked, setPicked] = useState<number | null>(null);
  const [tally, setTally] = useState<Tally>({ right: 0, total: 0 });
  const nextWrap = useRef<HTMLDivElement>(null);
  const answered = picked !== null;
  const correct = picked === question.correct;
  const right = question.options[question.correct] as AlgorithmDef;

  // After answering, put focus on "Next" so the loop works with one tap or one key press.
  useEffect(() => {
    if (answered) nextWrap.current?.querySelector('button')?.focus();
  }, [answered]);

  const choose = (index: number) => {
    if (answered) return;
    setPicked(index);
    setTally((s) => ({
      right: s.right + (index === question.correct ? 1 : 0),
      total: s.total + 1,
    }));
  };
  const next = () => {
    setQuestion(makeRecognitionQuestion(pool, Math.random, question.case.alg.id));
    setPicked(null);
  };

  return (
    <>
      <Card className="mt-4">
        <DrillHeading>{t('Which algorithm solves this case?')}</DrillHeading>
        <CasePicture diagram={question.case.diagram} />
        <p className="px-1 text-center type-footnote text-muted">
          {t('The case may be turned. Look at the pattern, not the position.')}
        </p>
      </Card>

      <div role="group" aria-label={t('Answers')} className="mt-3 space-y-2">
        {question.options.map((option, i) => {
          const isRight = i === question.correct;
          const isPicked = i === picked;
          return (
            <button
              key={option.id}
              type="button"
              disabled={answered}
              aria-disabled={answered}
              onClick={() => choose(i)}
              className={cn(
                'flex min-h-[52px] w-full items-center justify-between gap-2 rounded-xl border px-4 py-2 text-left type-body transition-colors',
                !answered && 'border-border bg-surface active:bg-accent-soft',
                answered && isRight && 'border-success bg-success/15',
                answered && isPicked && !isRight && 'border-danger bg-danger/15',
                answered && !isRight && !isPicked && 'border-border bg-surface opacity-60',
              )}
            >
              <span className="min-w-0 break-words">{t(option.name)}</span>
              {answered && isRight && (
                <span className="inline-flex shrink-0 items-center gap-1 type-footnote font-medium">
                  <Icon name="check" size={18} />
                  {t('Correct answer')}
                </span>
              )}
              {answered && isPicked && !isRight && (
                <span className="inline-flex shrink-0 items-center gap-1 type-footnote font-medium">
                  <Icon name="x" size={18} />
                  {t('Your answer')}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-3">
        {answered && (
          <Card>
            <p className="type-headline">
              {correct ? t('Correct!') : t('Not quite. This is {name}.', { name: t(right.name) })}
            </p>
            <p className="mt-1 type-subhead text-muted">{t(right.recognise)}</p>
            <div className="mt-3">
              <MoveText moves={question.case.solution} label={t('Solution moves')} />
            </div>
            <div ref={nextWrap} className="mt-3">
              <Button fullWidth onClick={next}>
                {t('Next question')}
              </Button>
            </div>
          </Card>
        )}
      </div>

      <p className="mt-3 px-1 text-center type-subhead text-muted" aria-live="off">
        {t('{right} of {total} right this round', tally)}
      </p>
    </>
  );
}

export function RecogniseScreen() {
  const drill = useDrillPool('mine');
  return (
    <Screen title={t('Recognition quiz')} back={{ to: TRAIN_PATH, label: t('Drills') }}>
      <p className="px-1 type-subhead text-muted">
        {t('Look at the last-layer picture and pick the algorithm that solves it. No timer.')}
      </p>
      <div className="mt-3">
        <PoolPicker pool={drill} />
      </div>
      {!drill.loading && <Round key={drill.key} pool={drill.pool} />}
    </Screen>
  );
}
