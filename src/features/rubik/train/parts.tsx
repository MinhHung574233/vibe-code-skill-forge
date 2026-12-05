import { useMemo, useState, type ReactNode } from 'react';
import { SegmentedControl } from '@/components/SegmentedControl';
import { t } from '@/i18n/core';
import { useAlgorithmProgress } from '../ui/useRubik';
import { CaseView } from '../ui/cubeDrawing';
import { colorName } from '../lab/palette';
import type { AlgorithmDef, CaseDiagram } from '../domain/algorithms';
import type { Face } from '../domain/cube';
import { selectPool, type PoolChoice, type SetFilter } from './cases';

const words = (faces: readonly Face[]) => faces.map(colorName).join(', ');
const rows = (faces: readonly Face[]) =>
  [0, 3, 6].map((i) => words(faces.slice(i, i + 3))).join('; ');

/** A plain-words version of a case picture, for screen readers. */
export function describeDiagram(d: CaseDiagram): string {
  return t(
    'Last-layer case. Top face, row by row: {top}. Back side: {back}. Right side: {right}. Front side: {front}. Left side: {left}.',
    {
      top: rows(d.top),
      back: words(d.back),
      right: words(d.right),
      front: words(d.front),
      left: words(d.left),
    },
  );
}

/** A last-layer case picture, enlarged for a phone and described for assistive tech. */
export function CasePicture({ diagram, label }: { diagram: CaseDiagram; label?: string }) {
  return (
    <div className="flex justify-center py-2">
      {/* `zoom` scales the 96 px drawing (and its layout box) without touching its source file. */}
      <div style={{ zoom: 1.6 }}>
        <CaseView diagram={diagram} label={label ?? describeDiagram(diagram)} />
      </div>
    </div>
  );
}

export interface DrillPool {
  loading: boolean;
  pool: AlgorithmDef[];
  usingFallback: boolean;
  /** Changes whenever the pool changes: use as a React `key` so a round restarts. */
  key: string;
  choice: PoolChoice;
  setChoice: (c: PoolChoice) => void;
  filter: SetFilter;
  setFilter: (f: SetFilter) => void;
}

/** The algorithm pool a drill draws from, chosen by the learner and fed by their progress. */
export function useDrillPool(defaultChoice: PoolChoice = 'mine'): DrillPool {
  const progress = useAlgorithmProgress();
  const [choice, setChoice] = useState<PoolChoice>(defaultChoice);
  const [filter, setFilter] = useState<SetFilter>('both');
  const selected = useMemo(() => selectPool(progress, choice, filter), [progress, choice, filter]);
  return {
    loading: progress === undefined,
    ...selected,
    key: `${choice}|${filter}|${selected.pool.map((a) => a.id).join(',')}`,
    choice,
    setChoice,
    filter,
    setFilter,
  };
}

/** Which algorithms to practise, and whether to include OLL, PLL or both. */
export function PoolPicker({ pool, showFilter = true }: { pool: DrillPool; showFilter?: boolean }) {
  return (
    <div className="space-y-2">
      <SegmentedControl
        label={t('Algorithms to practise')}
        value={pool.choice}
        onChange={pool.setChoice}
        options={[
          { value: 'mine', label: t('My algorithms') },
          { value: 'two-look', label: t('2-look set') },
          { value: 'all', label: t('All') },
        ]}
      />
      {showFilter && (
        <SegmentedControl
          label={t('Which last-layer step')}
          value={pool.filter}
          onChange={pool.setFilter}
          options={[
            { value: 'both', label: t('OLL and PLL') },
            { value: 'oll', label: t('OLL') },
            { value: 'pll', label: t('PLL') },
          ]}
        />
      )}
      {pool.usingFallback && (
        <p className="px-1 type-footnote text-muted">
          {t(
            'You have not marked any of these as Learning or Learned yet, so this uses the 2-look set.',
          )}
        </p>
      )}
    </div>
  );
}

/** A small heading used inside drill cards. */
export function DrillHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="type-footnote font-medium uppercase tracking-wide text-muted">{children}</h2>
  );
}
