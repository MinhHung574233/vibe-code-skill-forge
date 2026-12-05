import { useEffect, useMemo, useRef, useState } from 'react';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { ListRow, Section } from '@/components/Section';
import { systemClock } from '@/core/time/clock';
import { toLocalDate } from '@/core/time/localDate';
import { t } from '@/i18n/core';
import type { BoardMark } from '../ui/boardMarks';
import { CaroBoard } from '../ui/CaroBoard';
import { CARO_HOME } from '../ui/labels';
import { useConfirmMoves } from '../ui/useCaroPrefs';
import { explainAnswers, judgeMove } from './feedback';
import { boardOf, windowOf, type Puzzle, type TierId } from './model';
import {
  dailyPuzzle,
  loadTactics,
  nextPuzzle,
  puzzlesOf,
  saveTactics,
  tierCounts,
  withDaily,
  withSolved,
  type TacticsProgress,
} from './progress';
import { PUZZLES } from './puzzles';
import { kindLabel, promptOf, tierLabel, tierNote } from './text';

type View = { kind: 'menu' } | { kind: 'play'; set: 'daily' | TierId; id: string };

type Outcome =
  | { kind: 'idle' }
  | { kind: 'right'; pick: number; message: string }
  | { kind: 'wrong'; pick: number; message: string }
  | { kind: 'shown'; message: string };

/**
 * The tactics trainer: one puzzle at a time, tap a cell, get the verdict and the reason at once,
 * retry or reveal, and go to the next with one tap. There is no timer and nothing to start or
 * stop: the app counts active practice time by itself. Progress is kept in localStorage.
 */
export function TacticsScreen() {
  const [progress, setProgress] = useState<TacticsProgress>(loadTactics);
  const [view, setView] = useState<View>({ kind: 'menu' });
  const today = toLocalDate(systemClock.now());
  const solved = useMemo(() => new Set(progress.solved), [progress.solved]);

  const update = (next: TacticsProgress) => {
    setProgress(next);
    saveTactics(next);
  };

  const onSolved = (puzzle: Puzzle, daily: boolean) => {
    let next = withSolved(progress, puzzle.id);
    if (daily) next = withDaily(next, today);
    if (next !== progress) update(next);
  };

  const daily = dailyPuzzle(today);
  const dailyDone = progress.daily.includes(today);

  if (view.kind === 'play') {
    const list = view.set === 'daily' ? PUZZLES : puzzlesOf(view.set);
    const puzzle = PUZZLES.find((p) => p.id === view.id);
    if (puzzle) {
      const position = list.findIndex((p) => p.id === puzzle.id);
      return (
        <Screen title={t('Tactics')} back={{ to: CARO_HOME, label: t('Caro') }}>
          <PuzzleView
            key={puzzle.id}
            puzzle={puzzle}
            heading={
              view.set === 'daily'
                ? t('Daily puzzle')
                : t('Puzzle {n} of {total}', { n: position + 1, total: list.length })
            }
            alreadySolved={solved.has(puzzle.id)}
            onSolved={() => onSolved(puzzle, view.set === 'daily')}
            onNext={() => {
              // After the daily puzzle, carry on in the level that puzzle belongs to.
              const set = view.set === 'daily' ? puzzle.tier : view.set;
              const next = nextPuzzle(puzzlesOf(set), puzzle.id, new Set([...solved, puzzle.id]));
              setView(next ? { kind: 'play', set, id: next.id } : { kind: 'menu' });
            }}
            onMenu={() => setView({ kind: 'menu' })}
          />
        </Screen>
      );
    }
  }

  return (
    <Screen title={t('Tactics')} back={{ to: CARO_HOME, label: t('Caro') }}>
      <p className="type-body text-muted">
        {t('Short positions from real games. Tap the move. No timer: just keep going.')}
      </p>
      {daily && (
        <Card role="region" aria-labelledby="tactics-daily" className="mt-4">
          <div className="flex items-start justify-between gap-2">
            <h2 id="tactics-daily" className="type-title-2">
              {t('Daily puzzle')}
            </h2>
            {dailyDone && <Badge tone="success">{t('Solved today')}</Badge>}
          </div>
          <p className="mt-1 type-subhead text-muted">
            {tierLabel(daily.tier)} · {kindLabel(daily.kind)}
          </p>
          <Button
            fullWidth
            className="mt-3"
            onClick={() => setView({ kind: 'play', set: 'daily', id: daily.id })}
          >
            {dailyDone ? t('Play it again') : t("Play today's puzzle")}
          </Button>
        </Card>
      )}
      <Section title={t('Practice by level')}>
        {tierCounts(progress).map((count) => {
          const list = puzzlesOf(count.tier);
          const first = nextPuzzle(list, null, solved);
          return (
            <ListRow
              key={count.tier}
              title={tierLabel(count.tier)}
              subtitle={`${tierNote(count.tier)} ${t('Solved {done} of {total}', {
                done: count.solved,
                total: count.total,
              })}`}
              icon="target"
              onClick={() => first && setView({ kind: 'play', set: count.tier, id: first.id })}
            />
          );
        })}
      </Section>
    </Screen>
  );
}

interface PuzzleViewProps {
  puzzle: Puzzle;
  heading: string;
  alreadySolved: boolean;
  onSolved: () => void;
  onNext: () => void;
  onMenu: () => void;
}

function PuzzleView({ puzzle, heading, alreadySolved, onSolved, onNext, onMenu }: PuzzleViewProps) {
  const board = useMemo(() => boardOf(puzzle), [puzzle]);
  const view = useMemo(() => windowOf(puzzle), [puzzle]);
  const [confirmMoves] = useConfirmMoves();
  const [outcome, setOutcome] = useState<Outcome>({ kind: 'idle' });
  const [preview, setPreview] = useState<number | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => titleRef.current?.focus(), []);

  const choose = (index: number) => {
    setPreview(null);
    const verdict = judgeMove(puzzle, board, index);
    if (verdict.correct) {
      setOutcome({ kind: 'right', pick: index, message: verdict.message });
      onSolved();
    } else {
      setOutcome({ kind: 'wrong', pick: index, message: verdict.message });
    }
  };

  const onSelect = (index: number) => {
    if (confirmMoves && preview !== index) setPreview(index);
    else choose(index);
  };

  const marks: BoardMark[] =
    outcome.kind === 'wrong'
      ? [{ index: outcome.pick, kind: 'bad' }]
      : outcome.kind === 'right'
        ? [{ index: outcome.pick, kind: 'good' }]
        : outcome.kind === 'shown'
          ? puzzle.answers.map((index) => ({ index, kind: 'good' as const }))
          : [];
  const finished = outcome.kind === 'right' || outcome.kind === 'shown';
  const cells =
    outcome.kind === 'right'
      ? Uint8Array.from(board.game.cells, (value, index) =>
          index === outcome.pick ? board.toMove : value,
        )
      : board.game.cells;

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2">
        <h2 ref={titleRef} tabIndex={-1} className="type-title-2 outline-none">
          {heading}
        </h2>
        {(alreadySolved || outcome.kind === 'right') && <Badge tone="success">{t('Solved')}</Badge>}
      </div>
      <p className="type-subhead text-muted">
        {tierLabel(puzzle.tier)} · {kindLabel(puzzle.kind)}
      </p>
      <p className="type-headline">{promptOf(puzzle.kind)}</p>
      <p className="type-footnote text-muted">
        {board.toMove === 1 ? t('You play filled stones') : t('You play hollow stones')}
      </p>

      <div className="-mx-2">
        <CaroBoard
          size={puzzle.size}
          cells={cells}
          humanStone={board.toMove}
          lastMove={board.lastMove}
          winLine={[]}
          preview={finished ? null : preview}
          locked={finished}
          onSelect={onSelect}
          view={view}
          marks={marks}
        />
      </div>

      <div role="status" aria-live="polite" className="min-h-6">
        {outcome.kind === 'right' && (
          <p className="flex gap-2 type-subhead">
            <Icon name="check" size={20} className="mt-0.5 shrink-0 text-success" />
            <span>
              <strong>{t('Correct!')}</strong> {outcome.message}
            </span>
          </p>
        )}
        {outcome.kind === 'wrong' && (
          <p className="flex gap-2 type-subhead">
            <Icon name="x" size={20} className="mt-0.5 shrink-0 text-danger" />
            <span>
              <strong>{t('Not quite.')}</strong> {outcome.message}
            </span>
          </p>
        )}
        {outcome.kind === 'shown' && (
          <p className="flex gap-2 type-subhead">
            <Icon name="info" size={20} className="mt-0.5 shrink-0 text-accent" />
            <span>
              <strong>{t('Answer shown.')}</strong> {outcome.message}
            </span>
          </p>
        )}
        {outcome.kind === 'idle' && preview !== null && (
          <p className="type-subhead">{t('Tap the marked cell again, or press Place stone.')}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        {finished ? (
          <>
            <Button fullWidth onClick={onNext}>
              {t('Next puzzle')}
            </Button>
            {outcome.kind === 'shown' && (
              <Button fullWidth variant="ghost" onClick={() => setOutcome({ kind: 'idle' })}>
                {t('Try again')}
              </Button>
            )}
          </>
        ) : (
          <>
            {confirmMoves && (
              <Button
                fullWidth
                disabled={preview === null}
                onClick={() => preview !== null && choose(preview)}
              >
                {t('Place stone')}
              </Button>
            )}
            {outcome.kind === 'wrong' && (
              <Button fullWidth variant="secondary" onClick={() => setOutcome({ kind: 'idle' })}>
                {t('Try again')}
              </Button>
            )}
            <Button
              fullWidth
              variant="ghost"
              onClick={() => {
                setPreview(null);
                setOutcome({ kind: 'shown', message: explainAnswers(puzzle, board) });
              }}
            >
              {t('Show the answer')}
            </Button>
          </>
        )}
        <Button fullWidth variant="ghost" onClick={onMenu}>
          {t('All levels')}
        </Button>
      </div>
    </div>
  );
}
