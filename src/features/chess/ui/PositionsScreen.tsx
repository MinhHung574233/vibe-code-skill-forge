import { Chess, type Square } from 'chess.js';
import { useLiveQuery } from 'dexie-react-hooks';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { ListRow, Section } from '@/components/Section';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { getDb } from '@/db/boot';
import { t } from '@/i18n/core';
import {
  loadPositionProgress,
  recordPositionRun,
  type PositionProgress,
} from '../data/chessRepository';
import { coachGate, type CoachCard, type MoveSuggestion } from '../domain/coach';
import type { Level } from '../domain/engine';
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  POSITIONS,
  evaluateAttempt,
  formatMoveList,
  movesAfterTakeBack,
  nextPosition,
  positionById,
  sideAtPly,
  type TrainingPosition,
} from '../domain/positions';
import {
  checkedKingSquare,
  legalTargets,
  needsPromotion,
  parseUci,
  replay,
  type PromotionPiece,
} from '../domain/rules';
import { createEngineClient, type EngineClient } from '../workers/engineClient';
import { ChessBoard } from './ChessBoard';
import { CoachFeedback, CoachHint } from './CoachPanel';
import { PromotionSheet } from './PromotionSheet';
import { sideName } from './labels';
import { failText, goalText, successText } from './positionText';
import { CHESS_BASE } from './useChess';
import { useCoachPref } from './useCoachPref';

const LEVEL_OPTIONS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
] as const;

const POSITIONS_BASE = `${CHESS_BASE}/positions`;

/** "Completed · best: 7 moves", or nothing for a position that was never solved. */
function progressText(progress: PositionProgress | undefined): string | null {
  if (!progress) return null;
  return progress.bestMoves === 1
    ? t('Completed · best: {n} move', { n: progress.bestMoves })
    : t('Completed · best: {n} moves', { n: progress.bestMoves });
}

export function PositionsList() {
  const progress = useLiveQuery(() => loadPositionProgress(getDb()), []);
  const done = progress ? POSITIONS.filter((p) => progress.has(p.id)).length : 0;
  return (
    <Screen title={t('Practice positions')} back={{ to: CHESS_BASE, label: t('Chess') }}>
      <p className="type-subhead text-muted">
        {t(
          'Short exercises that each teach one skill. Play them out against the engine, with the coach if you want it. Nothing here changes your ratings.',
        )}
      </p>
      {CATEGORY_ORDER.map((category) => (
        <Section
          key={category}
          title={t(CATEGORY_LABELS[category])}
          footer={
            category === CATEGORY_ORDER[CATEGORY_ORDER.length - 1]
              ? t('{done} of {total} positions completed.', { done, total: POSITIONS.length })
              : undefined
          }
        >
          {POSITIONS.filter((p) => p.category === category).map((p) => (
            <ListRow
              key={p.id}
              title={t(p.title)}
              subtitle={[goalText(p.goal, p.maxMoves), progressText(progress?.get(p.id))]
                .filter(Boolean)
                .join(' · ')}
              icon="chess"
              iconColor="#64748b"
              to={`${POSITIONS_BASE}/${p.id}`}
            />
          ))}
        </Section>
      ))}
    </Screen>
  );
}

export function PositionRoute() {
  const { positionId } = useParams();
  const position = positionId ? positionById(positionId) : undefined;
  if (!position) return <Navigate to={POSITIONS_BASE} replace />;
  return <PositionSession key={position.id} position={position} />;
}

/** Keeps the engine level and a restart counter, so "Try again" starts a clean attempt. */
function PositionSession({ position }: { position: TrainingPosition }) {
  const [level, setLevel] = useState<Level>('hard');
  const [attempt, setAttempt] = useState(0);
  return (
    <PositionPlay
      key={attempt}
      position={position}
      level={level}
      onLevel={setLevel}
      onRestart={() => setAttempt((n) => n + 1)}
    />
  );
}

function PositionPlay({
  position,
  level,
  onLevel,
  onRestart,
}: {
  position: TrainingPosition;
  level: Level;
  onLevel: (level: Level) => void;
  onRestart: () => void;
}) {
  const navigate = useNavigate();
  const { learner } = position;
  const [moves, setMoves] = useState<readonly string[]>([]);
  const [coach, setCoach] = useCoachPref('chess-positions-coach', true);
  const [card, setCard] = useState<CoachCard | null>(null);
  const [hint, setHint] = useState<{ fen: string; suggestion: MoveSuggestion } | null>(null);
  const [hinting, setHinting] = useState(false);
  const [hintFailed, setHintFailed] = useState(false);
  const [promotion, setPromotion] = useState<{ from: Square; to: Square } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<'saving' | 'saved' | 'failed' | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const clientRef = useRef<EngineClient | null>(null);
  const recording = useRef(false);
  const moveListRef = useRef<HTMLParagraphElement>(null);

  const chess = useMemo(
    () => replay(moves, position.fen) ?? new Chess(position.fen),
    [moves, position],
  );
  const attempt = useMemo(() => evaluateAttempt(position, moves), [position, moves]);
  /** FEN before each move, then the current one last (the engine needs them for repetitions). */
  const fens = useMemo(() => {
    const walker = new Chess(position.fen);
    const list = [walker.fen()];
    for (const uci of moves) {
      walker.move(parseUci(uci));
      list.push(walker.fen());
    }
    return list;
  }, [moves, position]);

  const status = attempt.status;
  const playing = status.state === 'playing';
  const learnersTurn = chess.turn() === learner;
  const lastWasLearners = moves.length > 0 && sideAtPly(position.fen, moves.length - 1) === learner;
  const gate = coach && lastWasLearners ? coachGate(card, moves.length) : 'open';
  const cardPly = card?.ply ?? -1;
  const thinking = playing && !learnersTurn && error === null && gate === 'open';
  const checking = coach && playing && !learnersTurn && gate === 'checking';
  const waiting = coach && playing && !learnersTurn && gate === 'waiting';
  const history = chess.history({ verbose: true });
  const lastMove = history.at(-1);

  useEffect(() => {
    const client = createEngineClient();
    clientRef.current = client;
    return () => {
      client.dispose();
      clientRef.current = null;
    };
  }, []);

  // coach: grade the learner's move off the main thread
  useEffect(() => {
    if (!coach || !playing || learnersTurn || !lastWasLearners) return;
    const ply = moves.length - 1;
    if (cardPly === ply) return;
    const client = clientRef.current;
    if (!client) return;
    let cancelled = false;
    void client
      .analyse(fens[ply] as string, moves[ply] as string, fens.slice(0, ply))
      .then((analysis) => {
        if (!cancelled) setCard({ ply, status: 'done', analysis, acknowledged: false });
      })
      .catch(() => {
        // a failed check never blocks the exercise
        if (!cancelled) setCard({ ply, status: 'failed', acknowledged: false });
      });
    return () => {
      cancelled = true;
    };
  }, [coach, playing, learnersTurn, lastWasLearners, moves, fens, cardPly]);

  // the engine's turn: search off the main thread, then play the reply if nothing changed
  useEffect(() => {
    if (!playing || learnersTurn || gate !== 'open') return;
    const client = clientRef.current;
    if (!client) return;
    let cancelled = false;
    void client
      .findMove(chess.fen(), level, fens.slice(0, -1))
      .then((result) => {
        if (cancelled || !result.move) return;
        setMoves([...moves, result.move]);
      })
      .catch(() => {
        if (!cancelled)
          setError(t('The engine stopped unexpectedly. Use Start over to try again.'));
      });
    return () => {
      cancelled = true;
    };
  }, [moves, chess, fens, level, playing, learnersTurn, gate]);

  useEffect(() => {
    const el = moveListRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [moves.length]);

  /** Stores one successful attempt (once; a failed save can be retried). */
  const record = useCallback(() => {
    if (recording.current) return;
    recording.current = true;
    setSaveState('saving');
    recordPositionRun(getDb(), position.id, attempt.learnerMoves, Date.now()).then(
      (progress) => {
        setBest(progress.bestMoves);
        setSaveState('saved');
      },
      () => {
        recording.current = false;
        setSaveState('failed');
      },
    );
  }, [position.id, attempt.learnerMoves]);
  const succeeded = status.state === 'success';
  useEffect(() => {
    if (succeeded) record();
  }, [succeeded, record]);

  const targetsFrom = useCallback((from: Square) => legalTargets(chess, from), [chess]);

  const play = (uci: string) => {
    setMoves([...moves, uci]);
    setHint(null);
    setHintFailed(false);
  };

  const onBoardMove = (from: Square, to: Square) => {
    if (needsPromotion(chess, from, to)) setPromotion({ from, to });
    else play(from + to);
  };

  const choosePromotion = (piece: PromotionPiece) => {
    if (promotion) play(promotion.from + promotion.to + piece);
    setPromotion(null);
  };

  const takeBack = () => {
    const next = movesAfterTakeBack(position, moves);
    if (!next) return;
    setMoves(next);
    setCard(null);
    setHint(null);
    setHintFailed(false);
    setError(null);
  };

  const askForHint = () => {
    const client = clientRef.current;
    if (!client || hinting) return;
    const fen = chess.fen();
    setHinting(true);
    setHintFailed(false);
    client
      .suggest(fen, fens.slice(0, -1))
      .then((suggestion) => setHint({ fen, suggestion }))
      .catch(() => setHintFailed(true))
      .finally(() => setHinting(false));
  };

  const next = nextPosition(position.id);
  const shownHint = hint !== null && hint.fen === chess.fen() && learnersTurn && playing;
  const outlined =
    waiting && card?.analysis
      ? parseUci(card.analysis.bestUci)
      : shownHint
        ? parseUci(hint.suggestion.bestUci)
        : null;
  const hintSquares = outlined ? [outlined.from, outlined.to] : [];
  const shownCard = coach && !checking && card?.status === 'done' && card.analysis ? card : null;
  const canTakeBack = playing && !thinking && movesAfterTakeBack(position, moves) !== null;
  const moveText = formatMoveList(
    position.fen,
    history.map((m) => m.san),
  );

  let line = learnersTurn
    ? t('Move {n} of {max}', {
        n: Math.min(attempt.learnerMoves + 1, position.maxMoves),
        max: position.maxMoves,
      })
    : t('Engine is thinking…');
  if (playing && chess.inCheck()) {
    line = learnersTurn ? t('Check. Your move') : t('Check. Engine to move');
  }
  if (checking) line = t('Checking your move…');
  else if (waiting) line = t('Take the move back, or continue');

  const result =
    status.state === 'success'
      ? {
          good: true,
          title: t('Goal reached'),
          text: successText(status.reason, attempt.learnerMoves, attempt.lead),
        }
      : status.state === 'failed'
        ? {
            good: false,
            title: t('Not this time'),
            text: failText(status.reason, position.maxMoves),
          }
        : null;

  return (
    <Screen title={t(position.title)} back={{ to: POSITIONS_BASE, label: t('Practice positions') }}>
      <div className="space-y-3">
        <Card role="region" aria-labelledby="goal-title" className="space-y-1">
          <h2 id="goal-title" className="type-headline">
            {t('Your goal')}
          </h2>
          <p className="type-body">{goalText(position.goal, position.maxMoves)}</p>
          {position.goal.type === 'material' && (
            <p className="type-subhead text-muted">
              {t('Material lead now: {lead} (goal: {goal}).', {
                lead: attempt.lead,
                goal: position.goal.lead,
              })}
            </p>
          )}
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2 type-subhead text-muted">
          <Badge>{t('You play {color}.', { color: sideName(learner) })}</Badge>
          <span>
            {t('{used} of {max} moves used', {
              used: attempt.learnerMoves,
              max: position.maxMoves,
            })}
          </span>
        </div>

        <ChessBoard
          fen={chess.fen()}
          orientation={learner}
          movable={playing && learnersTurn && !thinking ? learner : null}
          targetsFrom={targetsFrom}
          onMove={onBoardMove}
          lastMove={lastMove ? { from: lastMove.from, to: lastMove.to } : null}
          checkSquare={checkedKingSquare(chess)}
          hints={hintSquares}
          label={t('Position board')}
        />

        <div role="status" aria-live="polite" className="min-h-[1.5rem]">
          {playing && <p className="type-headline">{line}</p>}
          {error && (
            <p role="alert" className="type-subhead text-danger">
              {error}
            </p>
          )}
        </div>

        {shownCard?.analysis && playing && (
          <CoachFeedback
            analysis={shownCard.analysis}
            waiting={waiting}
            onTakeBack={takeBack}
            onContinue={() => setCard({ ...shownCard, acknowledged: true })}
          />
        )}
        {shownHint && <CoachHint suggestion={hint.suggestion} />}
        {hintFailed && playing && (
          <p className="type-subhead text-muted">
            {t('The coach could not find a good move. Try again.')}
          </p>
        )}

        {result && (
          <Card role="region" aria-labelledby="attempt-result" className="space-y-2">
            <div aria-live="polite" className="space-y-1">
              <h2 id="attempt-result" className="flex items-center gap-2 type-title-2">
                <Icon
                  name={result.good ? 'check' : 'alert'}
                  size={22}
                  className={result.good ? 'text-success' : 'text-danger'}
                />
                {result.title}
              </h2>
              <p className="type-body">{result.text}</p>
            </div>
            {result.good && saveState === 'saved' && (
              <p className="type-footnote text-muted">
                {best !== null && best < attempt.learnerMoves
                  ? t('Progress saved on this device. Your best is {n} moves.', { n: best })
                  : t('Progress saved on this device.')}
              </p>
            )}
            {result.good && saveState === 'failed' && (
              <div className="space-y-2">
                <p role="alert" className="type-subhead text-danger">
                  {t('Your progress could not be saved.')}
                </p>
                <Button variant="secondary" fullWidth onClick={record}>
                  {t('Try saving again')}
                </Button>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Button variant={result.good ? 'secondary' : 'primary'} onClick={onRestart}>
                {t('Try again')}
              </Button>
              <Button
                variant={result.good ? 'primary' : 'secondary'}
                onClick={() => navigate(`${POSITIONS_BASE}/${(next ?? position).id}`)}
              >
                {t('Next position')}
              </Button>
            </div>
          </Card>
        )}

        <p
          aria-label={t('Moves')}
          ref={moveListRef}
          className="min-h-[2.5rem] overflow-x-auto whitespace-nowrap rounded-xl border border-border bg-surface px-3 py-2 type-subhead tabular-nums"
        >
          {moveText || <span className="text-muted">{t('No moves yet')}</span>}
        </p>

        {playing && (
          <div className="space-y-2">
            {learnersTurn && !thinking && (
              <Button variant="secondary" fullWidth loading={hinting} onClick={askForHint}>
                {t('Show me a good move')}
              </Button>
            )}
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" disabled={!canTakeBack} onClick={takeBack}>
                {t('Undo')}
              </Button>
              <Button variant="ghost" onClick={onRestart}>
                {t('Start over')}
              </Button>
            </div>
          </div>
        )}

        <Card className="space-y-3">
          <div>
            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 type-headline">
              <input
                type="checkbox"
                className="size-6 shrink-0 accent-[var(--accent)]"
                checked={coach}
                onChange={(event) => setCoach(event.target.checked)}
              />
              {t('Coach mode')}
            </label>
            <p className="type-footnote text-muted">
              {t('The coach checks each of your moves and shows a better one when you slip.')}
            </p>
          </div>
          <div>
            <p className="mb-2 type-subhead text-muted">{t('Engine level')}</p>
            <SegmentedControl
              label={t('Engine level')}
              options={LEVEL_OPTIONS.map((o) => ({ ...o, label: t(o.label) }))}
              value={level}
              onChange={onLevel}
            />
            <p className="mt-2 type-footnote text-muted">
              {t('A new level applies from the engine’s next move.')}
            </p>
          </div>
        </Card>

        <Card role="region" aria-labelledby="idea-title">
          <h2 id="idea-title" className="type-headline">
            {t('The idea')}
          </h2>
          <p className="mt-1 type-subhead text-muted">{t(position.summary)}</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 type-subhead">
            {position.ideas.map((idea) => (
              <li key={idea}>{t(idea)}</li>
            ))}
          </ul>
        </Card>
      </div>

      <PromotionSheet
        open={promotion !== null}
        color={learner}
        onChoose={choosePromotion}
        onCancel={() => setPromotion(null)}
      />
    </Screen>
  );
}
