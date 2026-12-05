import { BLACK, Board, EMPTY, WHITE, opponent, type Color } from './board';
import { rankMoves } from './ai';
import type { Rng } from './rng';

/**
 * Capture Go (Atari Go): the first side to capture N stones wins. There is no scoring, no passing
 * and no territory, so a beginner can learn liberties, atari and capture on their own.
 *
 * It uses the same stone rules as the full game (Board.play: capture first, suicide forbidden) plus
 * the simple ko rule (no immediate retake of a single stone). The board starts with the usual
 * "cross-cut" in the middle (two stones of each colour, crossed), and Black moves first.
 *
 * The opponent reuses the beginner engine's move ranking (`rankMoves`: capture, rescue, atari,
 * avoid self-atari) but, being a beginner, sometimes plays a careless random move instead.
 */

export const CAPTURE_SIZES = [5, 7] as const;
export type CaptureSize = (typeof CAPTURE_SIZES)[number];
export const CAPTURE_TARGETS = [1, 3] as const;
export type CaptureTarget = (typeof CAPTURE_TARGETS)[number];

/** Chance the opponent plays a random legal move instead of its best one. */
export const CAREFUL_SLIP = 0.25;
/** A game that has not ended after this many moves is decided by the captures so far. */
const MOVE_LIMIT = 160;

export interface CaptureState {
  size: CaptureSize;
  target: CaptureTarget;
  board: Board;
  toPlay: Color;
  /** Stones captured BY each colour. */
  captured: { black: number; white: number };
  /** Point that may not be played right now (simple ko), or -1. */
  ko: number;
  /** The last point played (-1 at the start). */
  last: number;
  moves: number;
  /** `null` while playing; `'draw'` when the move limit or a blocked position ends it level. */
  winner: Color | 'draw' | null;
}

export type CaptureRejection = 'occupied' | 'suicide' | 'ko' | 'over' | 'off-board';
export type CaptureMoveResult =
  { ok: true; state: CaptureState; captured: number[] } | { ok: false; reason: CaptureRejection };

export function newCaptureGame(size: CaptureSize, target: CaptureTarget): CaptureState {
  const board = Board.empty(size);
  const c = Math.floor((size - 1) / 2);
  const at = (x: number, y: number) => y * size + x;
  board.setStone(at(c, c), BLACK);
  board.setStone(at(c + 1, c + 1), BLACK);
  board.setStone(at(c + 1, c), WHITE);
  board.setStone(at(c, c + 1), WHITE);
  return {
    size,
    target,
    board,
    toPlay: BLACK,
    captured: { black: 0, white: 0 },
    ko: -1,
    last: -1,
    moves: 0,
    winner: null,
  };
}

const scoreOf = (state: CaptureState, color: Color): number =>
  color === BLACK ? state.captured.black : state.captured.white;

/** Every point the side to move may play. */
export function legalCapturePoints(state: CaptureState): number[] {
  if (state.winner !== null) return [];
  const out: number[] = [];
  for (let p = 0; p < state.board.cells.length; p++) {
    if (state.board.cells[p] !== EMPTY || p === state.ko) continue;
    if (state.board.isLegal(p, state.toPlay)) out.push(p);
  }
  return out;
}

/** Decides a game that cannot go on: more captures wins, level is a draw. */
function decideByCaptures(state: CaptureState): Color | 'draw' {
  const { black, white } = state.captured;
  return black > white ? BLACK : white > black ? WHITE : 'draw';
}

export function playCapture(state: CaptureState, point: number): CaptureMoveResult {
  if (state.winner !== null) return { ok: false, reason: 'over' };
  if (point === state.ko) return { ok: false, reason: 'ko' };
  const board = state.board.clone();
  const result = board.play(point, state.toPlay);
  if (!result.ok) return { ok: false, reason: result.reason };
  const gained = result.captured.length;
  const captured =
    state.toPlay === BLACK
      ? { black: state.captured.black + gained, white: state.captured.white }
      : { black: state.captured.black, white: state.captured.white + gained };
  const next: CaptureState = {
    ...state,
    board,
    toPlay: opponent(state.toPlay),
    captured,
    ko: result.ko,
    last: point,
    moves: state.moves + 1,
    winner: null,
  };
  if (scoreOf(next, state.toPlay) >= state.target) {
    return { ok: true, state: { ...next, winner: state.toPlay }, captured: result.captured };
  }
  // A side with nowhere to play, or a game that drags on, is decided by the captures so far.
  if (next.moves >= MOVE_LIMIT || legalCapturePoints(next).length === 0) {
    return {
      ok: true,
      state: { ...next, winner: decideByCaptures(next) },
      captured: result.captured,
    };
  }
  return { ok: true, state: next, captured: result.captured };
}

/** The opponent's move (`null` when it has none). Seeded `rng` makes it reproducible in tests. */
export function chooseCaptureMove(
  state: CaptureState,
  rng: Rng,
  slip: number = CAREFUL_SLIP,
): number | null {
  const legal = legalCapturePoints(state);
  if (legal.length === 0) return null;
  const random = () => legal[rng.int(legal.length)] as number;
  if (rng.next() < slip) return random();
  const legalSet = new Set(legal);
  const ranked = rankMoves(state.board, state.toPlay, state.ko, state.last).filter((m) =>
    legalSet.has(m.point),
  );
  const top = ranked[0];
  if (!top) return random();
  const best = ranked.filter((m) => m.score >= top.score - 3);
  return (best[rng.int(best.length)] as { point: number }).point;
}

/** A move worth trying for `color`: the engine's favourite for it (a hint for the learner). */
export function suggestCaptureHint(
  state: CaptureState,
  color: Color = state.toPlay,
): number | null {
  const probe: CaptureState = { ...state, toPlay: color };
  const legal = new Set(legalCapturePoints(probe));
  const top = rankMoves(state.board, color, state.ko, state.last).find((m) => legal.has(m.point));
  return top ? top.point : (legal.values().next().value ?? null);
}

/** Opponent groups with exactly one liberty: what the learner can capture next (for the hint text). */
export function groupsInAtari(board: Board, color: Color): number[][] {
  const seen = new Set<number>();
  const out: number[][] = [];
  for (let p = 0; p < board.cells.length; p++) {
    if (board.cells[p] !== color || seen.has(p)) continue;
    const g = board.group(p);
    for (const s of g.stones) seen.add(s);
    if (g.liberties.length === 1) out.push(g.stones);
  }
  return out;
}
