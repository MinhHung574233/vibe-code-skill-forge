import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { useNow } from '@/hooks/useNow';
import { t } from '@/i18n/core';
import { algorithmById, caseDiagram, type AlgorithmDef } from '../domain/algorithms';
import { MoveText } from '../lab/MoveText';
import { DRILL_PATHS, TRAIN_PATH } from './paths';
import { CasePicture, DrillHeading, PoolPicker, useDrillPool } from './parts';
import { useRecallCards, type RecallCards } from './recallStore';
import {
  DAY_MS,
  GRADES,
  NEW_RECALL_CARD,
  buildRecallQueue,
  describeNextReview,
  nextDueAt,
  type Grade,
} from './srs';

/** English keys; translated where shown. */
const GRADE_LABEL: Record<Grade, string> = {
  again: 'Again',
  hard: 'Hard',
  good: 'Good',
  easy: 'Easy',
};

/** "in 10 min", "in 3 days": how long until a card is due, using the same short labels as the review buttons. */
function waitLabel(ms: number): string {
  const minutes = Math.max(1, Math.round(ms / 60_000));
  if (minutes < 60) return t('{n} min', { n: minutes });
  const days = Math.max(1, Math.round(ms / DAY_MS));
  return days === 1 ? t('1 day') : t('{n} days', { n: days });
}

function Round({
  ids,
  cards,
  grade,
}: {
  ids: readonly string[];
  cards: RecallCards;
  grade: (algId: string, grade: Grade) => unknown;
}) {
  const now = useNow();
  // The queue is fixed when the round starts; "Again" cards are added to the end once.
  const [queue, setQueue] = useState<string[]>(() => buildRecallQueue(ids, cards, { now }).ids);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);

  const currentId = queue[index];
  const alg: AlgorithmDef | undefined = currentId ? algorithmById(currentId) : undefined;

  if (!alg || !currentId) {
    const next = nextDueAt(ids, cards);
    return (
      <Card className="mt-4">
        <p className="type-headline" aria-live="polite">
          {done > 0
            ? t('All done for now. {n} reviewed.', { n: done })
            : t('Nothing is due right now.')}
        </p>
        {next !== null && next > now && (
          <p className="mt-1 type-subhead text-muted">
            {t('Next review in {wait}.', { wait: waitLabel(next - now) })}
          </p>
        )}
        <p className="mt-2 type-subhead text-muted">
          {t('Want more? Make a case on your cube in the last-layer trainer.')}
        </p>
        <Link
          to={DRILL_PATHS['last-layer']}
          className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-accent-soft px-4 type-headline text-accent"
        >
          {t('Open the last-layer trainer')}
        </Link>
      </Card>
    );
  }

  const card = cards[currentId] ?? NEW_RECALL_CARD;
  const isNew = cards[currentId] === undefined;
  const onGrade = (g: Grade) => {
    grade(currentId, g);
    if (g === 'again' && !queue.slice(index + 1).includes(currentId)) {
      setQueue((q) => [...q, currentId]);
    }
    setDone((n) => n + 1);
    setRevealed(false);
    setIndex((i) => i + 1);
  };

  return (
    <Card className="mt-4">
      <div className="flex items-center justify-between gap-2">
        <DrillHeading>{isNew ? t('New case') : t('Review')}</DrillHeading>
        <p className="type-footnote text-muted">
          {t('Card {n} of {total}', { n: index + 1, total: queue.length })}
        </p>
      </div>
      <h2 className="mt-1 type-title-2">{t(alg.name)}</h2>
      <CasePicture diagram={caseDiagram(alg.moves)} />
      <p className="type-subhead text-muted">{t(alg.recognise)}</p>

      {!revealed ? (
        <>
          <p className="mt-3 type-subhead">{t('Do it on your cube from memory, then check.')}</p>
          <Button fullWidth className="mt-3" onClick={() => setRevealed(true)}>
            {t('Show the algorithm')}
          </Button>
        </>
      ) : (
        <div className="mt-3">
          <MoveText moves={alg.moves} label={t('Moves for {name}', { name: t(alg.name) })} />
          <p className="mt-3 type-subhead font-medium">{t('How did it go?')}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {GRADES.map((g) => (
              <Button
                key={g}
                variant={g === 'good' ? 'primary' : 'secondary'}
                onClick={() => onGrade(g)}
                className="flex-col gap-0 py-1.5"
              >
                <span>{t(GRADE_LABEL[g])}</span>
                <span className="type-footnote font-normal opacity-80">
                  {describeNextReview(card, g, now)}
                </span>
              </Button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

export function RecallScreen() {
  const drill = useDrillPool('mine');
  const [cards, grade] = useRecallCards();
  const ids = drill.pool.map((a) => a.id);
  const now = useNow();
  const queue = buildRecallQueue(ids, cards, { now });
  return (
    <Screen title={t('Recall flashcards')} back={{ to: TRAIN_PATH, label: t('Drills') }}>
      <p className="px-1 type-subhead text-muted">
        {t(
          'See the case, do the algorithm on your cube from memory, then check it. Cases you know come back less often.',
        )}
      </p>
      <div className="mt-3">
        <PoolPicker pool={drill} />
      </div>
      {!drill.loading && (
        <>
          <p className="mt-3 px-1 type-subhead text-muted" aria-live="polite">
            {t('{due} due, {fresh} new', { due: queue.dueCount, fresh: queue.newCount })}
          </p>
          <Round key={drill.key} ids={ids} cards={cards} grade={grade} />
        </>
      )}
    </Screen>
  );
}
