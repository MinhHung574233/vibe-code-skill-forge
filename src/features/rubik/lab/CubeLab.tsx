import { useId, useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { t } from '@/i18n/core';
import { cn } from '@/utils/cn';
import {
  applyAlgorithm,
  invertAlgorithm,
  isSolved,
  parseAlgorithm,
  solvedCube,
  type Cube,
} from '../domain/cube';
import { generateScramble } from '../domain/scramble';
import { describeCube } from './cubeState';
import { CubeFigure } from './CubeView';
import { checkGoal, GOALS } from './goals';
import { MoveText } from './MoveText';
import { faceName, tokenize } from './notation';

const FACES = ['U', 'D', 'L', 'R', 'F', 'B'] as const;
const SUFFIXES = ['', "'", '2'] as const;
const LAB_SCRAMBLE_LENGTH = 8;
const MAX_SHOWN_MOVES = 60;

export interface CubeLabState {
  cube: Cube;
  /** The moves the learner has made since the starting position. */
  history: readonly string[];
}

export interface CubeLabProps {
  /** Moves applied to a solved cube to build the starting position. */
  setup?: string;
  /** A goal id (see goals.ts): the lab says when it is reached. */
  goal?: string;
  /** Fewer controls (no scramble, no set-up box): for use inside a lesson. */
  compact?: boolean;
  initialView?: 'net' | 'iso' | '3d';
  onChange?: (state: CubeLabState) => void;
  className?: string;
}

function moveButtonLabel(face: (typeof FACES)[number], suffix: (typeof SUFFIXES)[number]): string {
  const move = face + suffix;
  const name = faceName(face);
  if (suffix === '') return t('Turn the {face} clockwise ({move})', { face: name, move });
  if (suffix === "'") return t('Turn the {face} counter-clockwise, {move}', { face: name, move });
  return t('Turn the {face} half a turn, {move}', { face: name, move });
}

function build(start: string, moves: readonly string[]): Cube {
  const all = [start, ...moves].join(' ').trim();
  return all ? applyAlgorithm(solvedCube(), all) : solvedCube();
}

/**
 * A cube you can turn: the 18 face moves as buttons, undo, start over, a short random scramble,
 * the moves you have made, and a plain-words summary of what the cube looks like. The cube is
 * drawn from the same 54-sticker simulator the rest of the app uses.
 */
export function CubeLab({
  setup = '',
  goal,
  compact = false,
  initialView = '3d',
  onChange,
  className,
}: CubeLabProps) {
  const [start, setStart] = useState(setup.trim());
  const [moves, setMoves] = useState<readonly string[]>([]);
  // Which move just happened, so the 3D cube can animate it: a new move plays that move, an undo
  // plays its inverse, anything else (start over, new setup) shows the new state at once.
  const [tracked, setTracked] = useState<{
    moves: readonly string[];
    move?: { name: string; key: number };
  }>({ moves: [] });
  if (tracked.moves !== moves) {
    const before = tracked.moves;
    let name = '';
    if (moves.length === before.length + 1 && before.every((m, i) => moves[i] === m)) {
      name = moves[moves.length - 1] ?? '';
    } else if (moves.length === before.length - 1 && moves.every((m, i) => before[i] === m)) {
      name = invertAlgorithm(before[before.length - 1] ?? '');
    }
    setTracked({ moves, move: { name, key: (tracked.move?.key ?? 0) + 1 } });
  }
  const [setupOpen, setSetupOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const errorId = useId();

  const cube = useMemo(() => build(start, moves), [start, moves]);
  const solved = isSolved(cube);
  const summary = useMemo(() => describeCube(cube), [cube]);
  const goalInfo = goal ? GOALS[goal] : undefined;
  const reached = goal ? checkGoal(goal, cube) : false;

  const apply = (next: readonly string[]) => {
    setMoves(next);
    onChange?.({ cube: build(start, next), history: next });
  };

  const restart = (nextStart: string) => {
    setStart(nextStart);
    setMoves([]);
    onChange?.({ cube: build(nextStart, []), history: [] });
  };

  const submitSetup = () => {
    const text = draft.trim();
    if (text !== '' && parseAlgorithm(text) === null) {
      setError(
        t(
          "I could not read that. Use letters such as R, U and F, with the marks ' and 2, separated by spaces.",
        ),
      );
      return;
    }
    setError(null);
    restart(tokenize(text).join(' '));
    setSetupOpen(false);
  };

  const shown = moves.length > MAX_SHOWN_MOVES ? moves.slice(-MAX_SHOWN_MOVES) : moves;

  return (
    <section
      aria-label={t('Cube lab')}
      className={cn('rounded-2xl border border-border bg-surface p-3', className)}
    >
      <CubeFigure
        cube={cube}
        label={t('Your cube. {summary}', { summary })}
        initialView={initialView}
        move={tracked.move}
      />

      <p
        role="status"
        className={cn(
          'mt-2 flex items-center gap-1.5 type-subhead font-medium',
          solved ? 'text-success' : 'text-muted',
        )}
      >
        <Icon name={solved ? 'check' : 'cube'} size={18} />
        {solved ? t('Solved!') : t('Not solved yet')}
      </p>
      {goalInfo && (
        <p
          role="status"
          className={cn(
            'mt-1 flex items-start gap-1.5 type-subhead',
            reached ? 'font-semibold text-success' : 'text-muted',
          )}
        >
          <Icon name={reached ? 'check' : 'target'} size={18} className="mt-0.5 shrink-0" />
          <span>
            {reached
              ? t('Goal reached: {goal}.', { goal: t(goalInfo.label) })
              : t('Goal: {goal}.', { goal: t(goalInfo.label) })}
          </span>
        </p>
      )}
      <p className="mt-1 type-footnote text-muted">{summary}</p>

      <div className="mt-3 grid grid-cols-6 gap-1.5">
        {SUFFIXES.map((suffix) =>
          FACES.map((face) => {
            const move = face + suffix;
            return (
              <button
                key={move}
                type="button"
                aria-label={moveButtonLabel(face, suffix)}
                onClick={() => apply([...moves, move])}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border bg-surface font-mono type-headline active:bg-accent-soft"
              >
                {move}
              </button>
            );
          }),
        )}
      </div>
      <p className="mt-1 type-footnote text-muted">
        {t(
          'Top row: clockwise. Middle row: counter-clockwise (the tick). Bottom row: half turn (2).',
        )}
      </p>

      <div className={cn('mt-3 grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-3')}>
        <Button
          variant="secondary"
          size="sm"
          disabled={moves.length === 0}
          onClick={() => apply(moves.slice(0, -1))}
        >
          {t('Undo')}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={moves.length === 0}
          onClick={() => restart(start)}
        >
          {t('Start over')}
        </Button>
        {!compact && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => restart(generateScramble(Math.random, LAB_SCRAMBLE_LENGTH))}
          >
            {t('Scramble')}
          </Button>
        )}
      </div>

      {moves.length > 0 && (
        <div className="mt-3">
          <p className="type-footnote text-muted">
            {moves.length === 1 ? t('1 move so far') : t('{n} moves so far', { n: moves.length })}
            {moves.length > shown.length
              ? ` ${t('(showing the last {n})', { n: shown.length })}`
              : ''}
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label={t('Your moves')}
            className="mt-1 max-h-44 overflow-y-auto rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <MoveText moves={shown.join(' ')} label={t('Your moves')} preview={false} />
          </div>
        </div>
      )}

      {!compact && (
        <div className="mt-3">
          <Button
            variant="ghost"
            size="sm"
            className="-ml-4"
            aria-expanded={setupOpen}
            onClick={() => setSetupOpen((v) => !v)}
          >
            {t('Set up a case')}
          </Button>
          {setupOpen && (
            <div className="mt-1">
              <label htmlFor={inputId} className="type-subhead font-medium">
                {t('Type the moves to start from')}
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  id={inputId}
                  type="text"
                  value={draft}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-invalid={error !== null}
                  aria-describedby={error ? errorId : undefined}
                  placeholder="R U R' U'"
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') submitSetup();
                  }}
                  className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-border bg-bg px-3 font-mono type-body"
                />
                <Button size="sm" onClick={submitSetup}>
                  {t('Set up')}
                </Button>
              </div>
              <p className="mt-1 type-footnote text-muted">
                {t('The moves are played on a solved cube. Leave it empty for a solved cube.')}
              </p>
              {error && (
                <p id={errorId} role="alert" className="mt-1 type-subhead text-danger">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
