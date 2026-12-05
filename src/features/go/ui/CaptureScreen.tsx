import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { t } from '@/i18n/core';
import { loadCaptureRecord, recordCaptureGame } from '../data/practiceStore';
import { BLACK, WHITE } from '../domain/board';
import {
  CAPTURE_SIZES,
  CAPTURE_TARGETS,
  chooseCaptureMove,
  newCaptureGame,
  playCapture,
  suggestCaptureHint,
  type CaptureRejection,
  type CaptureSize,
  type CaptureState,
  type CaptureTarget,
} from '../domain/captureGo';
import { captureKey, captureWinsBySize } from '../domain/practicePlan';
import { createRng, randomSeed } from '../domain/rng';
import { GoBoard } from './GoBoard';
import { useGoContext } from './hooks';
import { colorName, pointName } from './labels';

/** The computer waits a moment so the learner can see where it played. */
const REPLY_DELAY_MS = 350;

const rejectionText = (reason: CaptureRejection): string => {
  switch (reason) {
    case 'occupied':
      return t('That point is taken.');
    case 'suicide':
      return t('Not allowed: a stone with no liberties and no capture (suicide).');
    case 'ko':
      return t(
        'Not allowed: that would repeat an earlier board position (ko). Play elsewhere first.',
      );
    case 'over':
      return t('The game is over.');
    case 'off-board':
      return t('That point is not on the board.');
  }
};

const parseSize = (value: string | null): CaptureSize =>
  value === '7' ? 7 : value === '5' ? 5 : 5;
const parseTarget = (value: string | null): CaptureTarget =>
  value === '3' ? 3 : value === '1' ? 1 : 1;

const targetText = (target: CaptureTarget): string =>
  target === 1
    ? t('First to capture {n} stone wins.', { n: target })
    : t('First to capture {n} stones wins.', { n: target });

/** Capture Go: no scoring, just liberties. The first side to capture N stones wins. */
export function CaptureScreen() {
  const { base } = useGoContext();
  const [params] = useSearchParams();
  const [size, setSize] = useState<CaptureSize>(() => parseSize(params.get('size')));
  const [target, setTarget] = useState<CaptureTarget>(() => parseTarget(params.get('target')));
  const [game, setGame] = useState<CaptureState | null>(null);
  const [note, setNote] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [hint, setHint] = useState<number | null>(null);
  const [record, setRecord] = useState(loadCaptureRecord);
  const seed = useRef(randomSeed());

  const computerTurn = game !== null && game.winner === null && game.toPlay === WHITE;
  const humanTurn = game !== null && game.winner === null && game.toPlay === BLACK;

  const commit = useCallback(
    (next: CaptureState, previous: CaptureState, who: 'you' | 'computer') => {
      const point = next.last;
      const gained =
        next.captured.black +
        next.captured.white -
        previous.captured.black -
        previous.captured.white;
      const where = pointName(next.size, point);
      const name = who === 'you' ? t('You') : t('The computer');
      setNote(
        gained > 1
          ? t('{who} played {where} and captured {n} stones.', { who: name, where, n: gained })
          : gained === 1
            ? t('{who} played {where} and captured {n} stone.', { who: name, where, n: gained })
            : t('{who} played {where}.', { who: name, where }),
      );
      setGame(next);
      if (next.winner !== null && previous.winner === null) {
        if (next.winner === BLACK || next.winner === WHITE) {
          recordCaptureGame(next.size, next.target, next.winner === BLACK);
          setRecord(loadCaptureRecord());
        }
      }
    },
    [],
  );

  // The computer's turn: no button, it just answers after a moment.
  useEffect(() => {
    if (!game || !computerTurn) return;
    const rng = createRng(seed.current + game.moves * 7919);
    const timer = setTimeout(() => {
      const move = chooseCaptureMove(game, rng);
      if (move === null) return;
      const result = playCapture(game, move);
      if (result.ok) commit(result.state, game, 'computer');
    }, REPLY_DELAY_MS);
    return () => clearTimeout(timer);
  }, [game, computerTurn, commit]);

  const begin = () => {
    seed.current = randomSeed();
    setGame(newCaptureGame(size, target));
    setNote('');
    setMessage(null);
    setHint(null);
  };

  const onPoint = (point: number) => {
    if (!game || !humanTurn) return;
    const result = playCapture(game, point);
    if (!result.ok) {
      setMessage(rejectionText(result.reason));
      return;
    }
    setMessage(null);
    setHint(null);
    commit(result.state, game, 'you');
  };

  if (!game) {
    const wins = captureWinsBySize(record);
    return (
      <Screen title={t('Capture Go')} back={{ to: base, label: t('Go') }}>
        <Card role="region" aria-labelledby="capture-setup">
          <h2 id="capture-setup" className="type-title-2">
            {t('Capture the other side first')}
          </h2>
          <p className="mt-2 type-body">
            {t(
              'Take turns with the computer. A stone or group is captured when it has no liberties left. There is no scoring: the first side to capture the chosen number of stones wins. You play Black and move first.',
            )}
          </p>
          <div className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <p className="px-1 type-subhead font-medium">{t('Board')}</p>
              <SegmentedControl
                label={t('Board size')}
                options={CAPTURE_SIZES.map((s) => ({
                  value: String(s) as '5' | '7',
                  label: `${s}×${s}`,
                }))}
                value={String(size) as '5' | '7'}
                onChange={(v) => setSize(Number(v) as CaptureSize)}
              />
            </div>
            <div className="space-y-1.5">
              <p className="px-1 type-subhead font-medium">{t('Stones to capture')}</p>
              <SegmentedControl
                label={t('Stones to capture')}
                options={CAPTURE_TARGETS.map((n) => ({
                  value: String(n) as '1' | '3',
                  label: String(n),
                }))}
                value={String(target) as '1' | '3'}
                onChange={(v) => setTarget(Number(v) as CaptureTarget)}
              />
            </div>
            <Button fullWidth onClick={begin}>
              {t('Play')}
            </Button>
          </div>
        </Card>
        <p className="mt-4 type-subhead text-muted tabular-nums">
          {t('Games won: 5×5 {five} · 7×7 {seven}', { five: wins[5], seven: wins[7] })}
        </p>
      </Screen>
    );
  }

  const won = captureWinsBySize(record);
  const youCount = game.captured.black;
  const computerCount = game.captured.white;
  const statusText =
    game.winner === BLACK
      ? t('You win!')
      : game.winner === WHITE
        ? t('The computer wins this time.')
        : game.winner === 'draw'
          ? t('A draw: nobody could capture enough.')
          : computerTurn
            ? t('The computer is thinking…')
            : t('Your turn ({color})', { color: colorName(BLACK) });
  const lastRecord = record[captureKey(game.size, game.target)];

  return (
    <Screen title={t('Capture Go')} back={{ to: base, label: t('Go') }}>
      <p role="status" aria-live="polite" className="sr-only">
        {note}
        {game.winner !== null ? ` ${statusText}` : ''}
      </p>

      <div className="mb-3">
        {game.winner === null && (
          <p className="type-subhead font-medium" aria-busy={computerTurn}>
            {statusText}
          </p>
        )}
        <p className="type-footnote text-muted tabular-nums">
          {t('Captured: {you} {youCount} · {computer} {computerCount}', {
            you: t('You'),
            youCount,
            computer: t('The computer'),
            computerCount,
          })}
        </p>
        <p className="type-footnote text-muted">{targetText(game.target)}</p>
      </div>

      <GoBoard
        board={game.board}
        label={t('{size} by {size} Go board', { size: game.size })}
        lastMove={game.last >= 0 ? game.last : null}
        koPoint={game.winner === null && game.ko >= 0 ? game.ko : null}
        {...(hint !== null ? { highlights: new Set([hint]) } : {})}
        mode={humanTurn ? 'play' : 'none'}
        onPoint={onPoint}
        pointLabel={(p) => pointName(game.size, p)}
      />

      {message && (
        <p role="alert" className="mt-2 type-subhead text-danger">
          {message}
        </p>
      )}
      {hint !== null && (
        <p className="mt-2 type-subhead text-muted">{t('Try the ringed point.')}</p>
      )}

      {game.winner !== null && (
        <Card className="mt-4" role="region" aria-labelledby="capture-result">
          <h2 id="capture-result" className="type-title-2">
            {game.winner === BLACK
              ? t('You win!')
              : game.winner === WHITE
                ? t('The computer wins this time.')
                : t('A draw: nobody could capture enough.')}
          </h2>
          <p className="mt-1 type-subhead text-muted">
            {game.winner === WHITE
              ? t('Look for groups with one liberty left, and watch your own.')
              : t('Games won: 5×5 {five} · 7×7 {seven}', { five: won[5], seven: won[7] })}
          </p>
          {lastRecord && (
            <p className="mt-1 type-footnote text-muted tabular-nums">
              {t('{wins} won · {losses} lost', { wins: lastRecord.won, losses: lastRecord.lost })}
            </p>
          )}
          <div className="mt-4 flex flex-col gap-2">
            <Button onClick={begin}>{t('Play again')}</Button>
            <Button variant="secondary" onClick={() => setGame(null)}>
              {t('Change settings')}
            </Button>
          </div>
        </Card>
      )}

      {game.winner === null && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            disabled={!humanTurn}
            onClick={() => setHint(suggestCaptureHint(game, BLACK))}
          >
            {t('Hint')}
          </Button>
          <Button variant="secondary" onClick={() => setGame(null)}>
            {t('Change settings')}
          </Button>
        </div>
      )}
    </Screen>
  );
}
