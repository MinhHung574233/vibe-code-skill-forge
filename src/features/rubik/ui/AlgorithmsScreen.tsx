import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { t } from '@/i18n/core';
import { SegmentedControl } from '@/components/SegmentedControl';
import {
  algorithmsInSet,
  caseDiagram,
  type AlgorithmDef,
  type AlgorithmSet,
} from '../domain/algorithms';
import { TRAIN_PATH } from '../train/paths';
import { CaseView } from './cubeDrawing';
import { useAlgorithmProgress, useRubikService } from './useRubik';

const SETS = [
  { value: 'pll', label: 'PLL' },
  { value: 'oll', label: '2-look OLL' },
] as const;

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'learning', label: 'Learning' },
  { value: 'learned', label: 'Learned' },
] as const;
type Filter = (typeof FILTERS)[number]['value'];

/** English keys; translated where shown. */
const STATUS_LABEL = { learning: 'Learning', learned: 'Learned' } as const;

function AlgorithmCard({ alg }: { alg: AlgorithmDef }) {
  const service = useRubikService();
  const progress = useAlgorithmProgress();
  const status = progress?.get(alg.id);
  const diagram = useMemo(() => caseDiagram(alg.moves), [alg.moves]);

  return (
    <Card className="mt-3">
      <div className="flex gap-3">
        <CaseView diagram={diagram} label={t('Case picture for {name}', { name: t(alg.name) })} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="type-headline">{t(alg.name)}</h3>
            {status && <Badge>{t(STATUS_LABEL[status])}</Badge>}
          </div>
          <p
            className="mt-1 break-words font-mono type-callout"
            aria-label={t('Moves for {name}', { name: t(alg.name) })}
          >
            {alg.moves}
          </p>
        </div>
      </div>
      <p className="mt-3 type-subhead text-muted">{t(alg.recognise)}</p>
      <div className="mt-3 flex gap-2">
        <Button
          size="sm"
          variant={status === 'learning' ? 'primary' : 'secondary'}
          aria-pressed={status === 'learning'}
          onClick={() =>
            void service.setAlgorithmStatus(alg.id, status === 'learning' ? null : 'learning')
          }
        >
          {t('Learning')}
        </Button>
        <Button
          size="sm"
          variant={status === 'learned' ? 'primary' : 'secondary'}
          aria-pressed={status === 'learned'}
          onClick={() =>
            void service.setAlgorithmStatus(alg.id, status === 'learned' ? null : 'learned')
          }
        >
          {t('Learned')}
        </Button>
      </div>
    </Card>
  );
}

export function AlgorithmsScreen() {
  const [set, setSet] = useState<AlgorithmSet>('pll');
  const [filter, setFilter] = useState<Filter>('all');
  const progress = useAlgorithmProgress();
  const list = algorithmsInSet(set);
  const learned = list.filter((a) => progress?.get(a.id) === 'learned').length;
  const shown = filter === 'all' ? list : list.filter((a) => progress?.get(a.id) === filter);

  return (
    <Screen title={t('Algorithms')} back={{ to: '/practice/rubik', label: t('Rubik') }}>
      <SegmentedControl
        options={SETS.map((o) => ({ value: o.value, label: t(o.label) }))}
        value={set}
        onChange={setSet}
        label={t('Algorithm set')}
      />
      <div className="mt-2">
        <SegmentedControl
          options={FILTERS.map((o) => ({ value: o.value, label: t(o.label) }))}
          value={filter}
          onChange={setFilter}
          label={t('Show algorithms')}
        />
      </div>
      <p className="mt-3 px-1 type-subhead text-muted">
        {t(
          '{learned} of {total} learned. Notation is for a yellow-top cube with green in front. The pictures show the case each algorithm solves.',
          { learned, total: list.length },
        )}
      </p>
      <Link
        to={TRAIN_PATH}
        className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-accent-soft px-4 type-headline text-accent"
      >
        {t('Practise these with drills')}
      </Link>
      {shown.length === 0 && (
        <p className="mt-4 px-1 type-subhead text-muted">
          {t('No algorithms here yet. Mark one as Learning or Learned to see it in this list.')}
        </p>
      )}
      {shown.map((alg) => (
        <AlgorithmCard key={alg.id} alg={alg} />
      ))}
    </Screen>
  );
}
