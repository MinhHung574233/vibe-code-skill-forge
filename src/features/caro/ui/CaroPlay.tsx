import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { systemClock } from '@/core/time/clock';
import { getDb } from '@/db/boot';
import { t } from '@/i18n/core';
import type { CompletionOutcome } from '@/features/training/domain/session';
import { SessionCompleteSheet } from '@/features/training/ui/SessionCompleteSheet';
import { useTrainingEngine } from '@/features/training/ui/useTraining';
import { clearDraft, loadDraft, saveDraft } from '../data/caroRepository';
import { findThreats, hintReason, hintText, threatMarks, type HintReason } from '../tactics/assist';
import { finishGame, type FinishResult } from '../data/finishGame';
import {
  firstDeadFive,
  isLegalMove,
  playMove,
  replay,
  stoneToMove,
  type GameState,
} from '../domain/game';
import {
  MIN_PLAYER_MOVES_FOR_SESSION,
  canUndo,
  outcomeOf,
  undoPair,
  type CaroDraft,
  type Outcome,
} from '../domain/play';
import type { Position } from '../tactics/solver';
import type { BoardMark } from './boardMarks';
import { CaroBoard } from './CaroBoard';
import { CARO_HOME, cellName, levelLabel, variantLabel } from './labels';
import { useAiClient, useConfirmMoves, useShowThreats } from './useCaroPrefs';

/** `practice/caro/play`: loads the saved game; without one there is nothing to play. */
export function CaroPlay() {
  const [draft, setDraft] = useState<CaroDraft | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    void loadDraft(getDb())
      .catch(() => null) // an unreadable saved game counts as none: back to the module home
      .then((saved) => {
        if (!cancelled) setDraft(saved);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (draft === undefined) {
    return (
      <Screen title={t('Play')} back={{ to: CARO_HOME, label: t('Caro') }}>
        <Skeleton className="aspect-square w-full" />
      </Screen>
    );
  }
  if (draft === null) return <Navigate to={CARO_HOME} replace />;
  return <GameScreen key={draft.id} draft={draft} />;
}

function statusText(args: {
  outcome: Outcome | null;
  thinking: boolean;
  aiFailed: boolean;
  aiming: boolean;
}): string {
  if (args.outcome === 'win') return t('You win!');
  if (args.outcome === 'loss') return t('The computer wins.');
  if (args.outcome === 'draw') return t('Draw: the board is full.');
  if (args.aiFailed) return t('The computer could not move.');
  if (args.thinking) return t('Computer is thinking…');
  return args.aiming ? t('Tap the marked cell again, or press Place stone.') : t('Your move.');
}

function GameScreen({ draft }: { draft: CaroDraft }) {
  const navigate = useNavigate();
  const engine = useTrainingEngine();
  const ai = useAiClient();
  const [confirmMoves, setConfirmMoves] = useConfirmMoves();
  const [showThreats, setShowThreats] = useShowThreats();

  const [game, setGame] = useState<GameState>(() => replay(draft.size, draft.moves, draft));
  const [preview, setPreview] = useState<number | null>(null);
  const [resignOpen, setResignOpen] = useState(false);
  const [aiFailed, setAiFailed] = useState(false);
  const [aiAttempt, setAiAttempt] = useState(0);
  const [saveFailed, setSaveFailed] = useState(false);
  const [finish, setFinish] = useState<FinishResult | null>(null);
  const [finishAttempt, setFinishAttempt] = useState(0);
  const [sheet, setSheet] = useState<CompletionOutcome | null>(null);
  const [hint, setHint] = useState<{ move: number; reason: HintReason } | null>(null);
  const [hinting, setHinting] = useState(false);
  const [hintFailed, setHintFailed] = useState(false);
  /** Once Hint has been used the game is flagged for good (and saved with the game). */
  const assisted = useRef(draft.assisted === true);
  const [assistedShown, setAssistedShown] = useState(draft.assisted === true);
  const undos = useRef(draft.undos);
  const finishing = useRef(false);
  /** Fixed when the game ends, so a retry records the same game rather than a later one. */
  const endedAt = useRef<number | null>(null);

  const human = draft.humanStone;
  const outcome = outcomeOf(game.status, human);
  const thinking = outcome === null && stoneToMove(game) !== human;
  const locked = outcome !== null || thinking || hinting;
  const lastMove = game.moves.at(-1) ?? null;

  /** Every position change goes through here so the saved game never lags the board. */
  const commit = useCallback(
    (next: GameState) => {
      setGame(next);
      setPreview(null);
      setHint(null);
      const saved: CaroDraft = {
        ...draft,
        moves: next.moves,
        undos: undos.current,
        ...(assisted.current ? { assisted: true } : {}),
      };
      void saveDraft(getDb(), saved, systemClock.now()).then(
        () => setSaveFailed(false),
        () => setSaveFailed(true),
      );
    },
    [draft],
  );

  // The computer's turn. Cancelled (result ignored) if the position changes or the screen closes.
  useEffect(() => {
    if (!thinking) return;
    let cancelled = false;
    void ai
      .chooseMove({
        size: draft.size,
        moves: game.moves,
        level: draft.level,
        rule: draft.rule,
        obstacles: draft.obstacles,
      })
      .then((result) => {
        if (cancelled) return;
        if (isLegalMove(game, result.move)) {
          setAiFailed(false);
          commit(playMove(game, result.move));
        } else {
          setAiFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setAiFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [thinking, game, draft.size, draft.level, draft.rule, draft.obstacles, ai, commit, aiAttempt]);

  // The game just ended on the board: record it once (a retry after an error bumps the attempt).
  useEffect(() => {
    if (outcome === null || finishing.current) return;
    finishing.current = true;
    endedAt.current ??= systemClock.now();
    void finishGame(
      { db: getDb(), engine, clock: systemClock, endedAt: endedAt.current },
      assisted.current ? { ...draft, assisted: true } : draft,
      game,
    ).then((result) => {
      setFinish(result);
      if (result.ok && result.session) setSheet(result.session);
    });
  }, [outcome, draft, game, engine, finishAttempt]);

  const place = (index: number) => {
    if (locked || !isLegalMove(game, index)) return;
    commit(playMove(game, index));
  };

  const askHint = () => {
    if (locked) return;
    assisted.current = true;
    setAssistedShown(true);
    setHinting(true);
    setHintFailed(false);
    // Flag the game at once, so closing the app right now still leaves it flagged.
    const saved: CaroDraft = {
      ...draft,
      moves: game.moves,
      undos: undos.current,
      assisted: true,
    };
    void saveDraft(getDb(), saved, systemClock.now()).catch(() => setSaveFailed(true));
    const position = game;
    void ai
      .chooseMove({
        size: draft.size,
        moves: position.moves,
        level: 'hard',
        rule: draft.rule,
        obstacles: draft.obstacles,
      })
      .then((result) => {
        if (!isLegalMove(position, result.move)) {
          setHintFailed(true);
          return;
        }
        const pos: Position = { size: position.size, rule: position.rule, cells: position.cells };
        setHint({ move: result.move, reason: hintReason(pos, human, result.move) });
        if (confirmMoves) setPreview(result.move);
      })
      .catch(() => setHintFailed(true))
      .finally(() => setHinting(false));
  };

  const onSelect = (index: number) => {
    if (confirmMoves && preview !== index) setPreview(index);
    else place(index);
  };

  const undo = () => {
    undos.current += 1;
    commit(undoPair(game));
  };

  const resign = async () => {
    setResignOpen(false);
    try {
      await clearDraft(getDb()); // resigning records nothing: no result, no session, no XP
    } finally {
      void navigate(CARO_HOME);
    }
  };

  const retryFinish = () => {
    finishing.current = false;
    setFinish(null);
    setFinishAttempt((n) => n + 1);
  };

  // The first five that the 'blocked' rule rejected: the hint stays up for the rest of the game
  // and is derived from the moves, so a resumed game shows it too.
  const deadFive = useMemo(() => firstDeadFive(game), [game]);

  // Show threats: computed from the cells (a few ms even on 19x19, see assist.test.ts).
  const threats = useMemo(
    () =>
      showThreats && outcome === null && !thinking
        ? findThreats({ size: game.size, rule: game.rule, cells: game.cells.slice() }, human)
        : [],
    [showThreats, outcome, thinking, game, human],
  );
  const marks = useMemo<BoardMark[]>(() => {
    const list = threatMarks(threats);
    return hint && !list.some((m) => m.index === hint.move)
      ? [...list, { index: hint.move, kind: 'hint' }]
      : hint
        ? list.map((m) => (m.index === hint.move ? { index: hint.move, kind: 'hint' as const } : m))
        : list;
  }, [threats, hint]);
  const youThreats = threats.filter((th) => th.side === 'you').length;

  const youPlay = human === 1 ? t('You play filled stones') : t('You play hollow stones');
  const size = draft.size;

  return (
    <Screen title={t('Play')} back={{ to: CARO_HOME, label: t('Caro') }}>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 type-subhead text-muted">
          <span>
            {levelLabel(draft.level)} · {size}×{size}
          </span>
          <span>{youPlay}</span>
        </div>
        <div>
          <Badge>
            {variantLabel({ size, rule: draft.rule, obstacles: draft.obstacles.length })}
          </Badge>
        </div>

        <p role="status" className="min-h-6 type-headline">
          {statusText({ outcome, thinking, aiFailed, aiming: confirmMoves && preview !== null })}
        </p>
        {deadFive !== null && (
          <p className="type-footnote text-muted">
            {t('That five is blocked at both ends, so the game goes on.')}
          </p>
        )}

        {/* 19x19 on a 390 pt phone needs the full width to keep cells near 20 pt */}
        <div className={size === 19 ? '-mx-4' : '-mx-2'}>
          <CaroBoard
            size={size}
            cells={game.cells}
            humanStone={human}
            lastMove={lastMove}
            winLine={game.status.kind === 'won' ? game.status.line : []}
            preview={preview}
            locked={locked}
            onSelect={onSelect}
            marks={marks}
          />
        </div>

        {showThreats && outcome === null && (
          <div className="space-y-1">
            <p role="status" className="type-footnote">
              {t('Threats: {you} for you, {opponent} for the opponent.', {
                you: youThreats,
                opponent: threats.length - youThreats,
              })}
            </p>
            <p className="type-footnote text-muted">
              {t(
                'Solid outline: you would make it. Dashed outline: the opponent would. 5 is five, 4 is a four that cannot be stopped, 43 is a four-three.',
              )}
            </p>
          </div>
        )}
        {(hint || hinting || hintFailed) && (
          <p role="status" className="type-subhead">
            {hinting
              ? t('Looking for a hint…')
              : hintFailed
                ? t('Could not find a hint. Try again.')
                : hint
                  ? `${t('Hint: {cell}.', { cell: cellName(size, hint.move) })} ${hintText(hint.reason)}`
                  : ''}
          </p>
        )}
        {assistedShown && (
          <p className="type-footnote text-muted">
            {t('You used a hint, so this game will not count in your win rate.')}
          </p>
        )}

        {aiFailed && (
          <Button
            fullWidth
            variant="secondary"
            onClick={() => {
              setAiFailed(false);
              setAiAttempt((n) => n + 1);
            }}
          >
            {t('Try again')}
          </Button>
        )}

        {saveFailed && (
          <p role="alert" className="type-footnote text-danger">
            {t(
              'Could not save your progress. The game is still playable here, but may not resume.',
            )}
          </p>
        )}

        {outcome === null ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Chip selected={confirmMoves} onClick={() => setConfirmMoves(!confirmMoves)}>
                {t('Confirm each move')}
              </Chip>
              <Chip selected={showThreats} onClick={() => setShowThreats(!showThreats)}>
                {t('Show threats')}
              </Chip>
            </div>
            <div className="flex gap-2">
              {confirmMoves && (
                <Button
                  className="flex-1"
                  disabled={preview === null || locked}
                  onClick={() => preview !== null && place(preview)}
                >
                  {t('Place stone')}
                </Button>
              )}
              <Button variant="secondary" className="flex-1" disabled={locked} onClick={askHint}>
                {t('Hint')}
              </Button>
              {draft.level === 'easy' && (
                <Button
                  variant="secondary"
                  className="flex-1"
                  disabled={thinking || !canUndo(game, draft)}
                  onClick={undo}
                >
                  {t('Undo')}
                </Button>
              )}
              <Button
                variant="destructive"
                size="sm"
                className="flex-1"
                onClick={() => setResignOpen(true)}
              >
                {t('Resign')}
              </Button>
            </div>
          </div>
        ) : (
          <Card>
            <h2 className="type-title-2">
              {outcome === 'win' ? t('You won') : outcome === 'loss' ? t('You lost') : t('Draw')}
            </h2>
            <p className="mt-1 type-subhead text-muted">
              {t('{count} moves on {level}.', {
                count: game.moves.length,
                level: levelLabel(draft.level),
              })}
              {finish?.ok && finish.session === null
                ? ` ${t('Games with fewer than {count} of your own moves earn no XP.', { count: MIN_PLAYER_MOVES_FOR_SESSION })}`
                : ''}
            </p>
            {finish && !finish.ok && (
              <div className="mt-3 space-y-2">
                <p role="alert" className="type-subhead text-danger">
                  {finish.message}
                </p>
                <Button variant="secondary" fullWidth onClick={retryFinish}>
                  {t('Try saving again')}
                </Button>
              </div>
            )}
            <Button
              fullWidth
              className="mt-4"
              disabled={finish === null}
              onClick={() => void navigate(CARO_HOME)}
            >
              {t('New game')}
            </Button>
          </Card>
        )}

        <details className="rounded-2xl border border-border bg-surface px-4">
          <summary className="flex min-h-[44px] cursor-pointer items-center type-subhead">
            {t('Move list ({count})', { count: game.moves.length })}
          </summary>
          <ol className="space-y-1 pb-3 type-footnote tabular-nums">
            {game.moves.map((cell, k) => {
              const stone = k % 2 === 0 ? 1 : 2;
              return (
                <li key={k}>
                  {t('{n}. {who}: {cell}', {
                    n: k + 1,
                    who: stone === human ? t('You') : t('Computer'),
                    cell: cellName(size, cell),
                  })}
                </li>
              );
            })}
          </ol>
        </details>
      </div>

      <ConfirmDialog
        open={resignOpen}
        destructive
        title={t('Resign this game?')}
        message={t('The game ends and nothing is recorded: no result, no XP.')}
        confirmLabel={t('Resign')}
        onConfirm={() => void resign()}
        onCancel={() => setResignOpen(false)}
      />
      <SessionCompleteSheet outcome={sheet} onClose={() => setSheet(null)} />
    </Screen>
  );
}
