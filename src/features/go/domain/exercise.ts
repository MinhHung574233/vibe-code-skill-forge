import {
  BLACK,
  EMPTY,
  WHITE,
  boardFromRows,
  opponent,
  type Board,
  type BoardSize,
  type Color,
} from './board';
import {
  gameResult,
  gameStatus,
  passTurn,
  playStone,
  type GameResult,
  type GameState,
  type MoveRejection,
} from './game';
import { areaScore } from './scoring';
import { isUnconditionallyAlive } from './tsumegoSolver';
import type { Pt } from './tsumegoTypes';

/**
 * Interactive Go exercises ("Learn to play"). An exercise is a tiny pre-set position, a goal and
 * the reason a wrong answer is wrong. Nothing here is hard-coded as "the answer": every answer is
 * worked out by the real rules engine (`Board.play`, `playStone`, area scoring, Benson's algorithm),
 * and the listed `solutions` are only a statement the tests compare with that computation.
 *
 * The positions are small squares (5x5 to 9x9) written as text diagrams (`.` empty, `X` black,
 * `O` white). They are not real games, so the board is built directly and the game state is
 * made with `exerciseGame` (the rules in game.ts do not depend on the board being 9, 13 or 19).
 */

export type SideName = 'black' | 'white';
export const colorOfSide = (side: SideName): Color => (side === 'black' ? BLACK : WHITE);

export type Choice = number | SideName;

export type ChooseAsk =
  /** Liberties of the marked stone's group. */
  'liberties' | 'black-points' | 'white-points' | 'black-territory' | 'winner';

export type PlayGoal =
  /** The move captures (the marked stone when `target` is set, any stone otherwise). */
  | 'capture'
  /** After the move the marked group has exactly one liberty. */
  | 'atari'
  /** After the move the marked group has at least two liberties. */
  | 'save'
  /** After the move the marked group is unconditionally alive (two real eyes, Benson). */
  | 'two-eyes';

/** A move played before the exercise starts, so ko and "the board changed" can be taught. */
export interface SetupMove {
  color: SideName;
  at: Pt | null;
}

export interface Refutation {
  move: Pt;
  why: string;
}

interface ExerciseBase {
  id: string;
  /** The goal, as an instruction ("Capture the white stone."). */
  prompt: string;
  rows: readonly string[];
  /** Who is to move once `setup` is played. */
  toPlay: SideName;
  setup?: readonly SetupMove[];
  /** Komi for exercises that score the position (0.5 unless said otherwise). */
  komi?: number;
  /** The stone (or a stone of the group) the exercise is about; drawn with a triangle. */
  target?: Pt;
  /** Shown when the learner gets it right: the idea in plain words. */
  explain: string;
  /** A nudge that does not give the answer away. */
  hint: string;
}

export interface ChooseExercise extends ExerciseBase {
  kind: 'choose';
  ask: ChooseAsk;
  options: readonly Choice[];
  /** The expected answer (the tests check it against the rules engine). */
  answer: Choice;
}

/** Tap a stone of the group that is in atari. */
export interface TapAtariExercise extends ExerciseBase {
  kind: 'tap-atari';
  side: SideName;
  /** Every stone of every group of `side` that has exactly one liberty. */
  solutions: readonly Pt[];
}

/** Tap a stone of a group that has two real eyes (cannot be captured). */
export interface TapAliveExercise extends ExerciseBase {
  kind: 'tap-alive';
  side: SideName;
  solutions: readonly Pt[];
}

export interface PlayExercise extends ExerciseBase {
  kind: 'play';
  goal: PlayGoal;
  /** EVERY legal move that reaches the goal. */
  solutions: readonly Pt[];
  /** Tempting moves with their own explanation (other wrong moves get a general one). */
  wrong?: readonly Refutation[];
  /** Show a Pass button: passing is wrong here, and the exercise says why. */
  allowPass?: boolean;
}

/** Tap the one point where the side to move is NOT allowed to play. */
export interface FindIllegalExercise extends ExerciseBase {
  kind: 'find-illegal';
  /** Which rule forbids it. */
  reason: 'suicide' | 'superko';
  /** EVERY empty point the side to move may not play. */
  solutions: readonly Pt[];
}

/** The right move is to pass. Two passes end the game. */
export interface PassExercise extends ExerciseBase {
  kind: 'pass';
}

export type Exercise =
  | ChooseExercise
  | TapAtariExercise
  | TapAliveExercise
  | PlayExercise
  | FindIllegalExercise
  | PassExercise;

export type Answer =
  { kind: 'point'; point: number } | { kind: 'choice'; value: Choice } | { kind: 'pass' };

/** An English sentence with `{placeholders}`; the UI translates it with `t(text, params)`. */
export interface Reason {
  text: string;
  params?: Record<string, string | number>;
}

export interface Evaluation {
  correct: boolean;
  /** The position to show after the answer (the stone placed and captures removed, or unchanged). */
  board: Board;
  lastMove: number | null;
  /** Points to ring: the liberties, the eyes, the forbidden point. */
  rings: number[];
  /** Why a wrong answer is wrong (`null` when the answer is right). */
  reason: Reason | null;
  /** Facts worked out by the rules engine, shown after any answer (counts, totals). */
  detail: Reason | null;
  /** The finished game, for the "pass" exercise. */
  result: GameResult | null;
}

/** Every generic sentence this module can produce, so the content tests can check translations. */
export const REASONS = {
  occupied: 'That point is taken.',
  suicide: 'Not allowed: a stone with no liberties and no capture (suicide).',
  superko: 'Not allowed: that would repeat an earlier board position (ko). Play elsewhere first.',
  offBoard: 'That point is not on the board.',
  libertiesCount:
    'Not quite. Every empty point touching the stone or group is one liberty: look at the rings. There are {n}.',
  libertiesDetail: 'Liberties: {n}.',
  blackPoints:
    'Black has {stones} stones and {territory} empty points that only Black touches: {total} points.',
  whitePoints:
    'White has {stones} stones and {territory} empty points that only White touches: {total} points.',
  blackTerritory: 'Territory is the empty points that only one side touches. Black has {n}.',
  winnerDetail: 'Black: {black} points. White: {white} + {komi} komi = {total}.',
  winnerWrong: 'Not quite. Compare the totals, and remember that White adds komi.',
  wrongColour: 'That is a {color} stone. Tap a {wanted} stone.',
  notAtari: 'That group still has {n} liberties, so it is not in atari.',
  notAlive: 'This group does not have two separate eyes, so it can still be captured.',
  aliveDetail: 'The group has two separate eyes: the opponent cannot play in either of them.',
  captureMissed:
    'That does not capture anything. Look for a stone with one liberty left and play on that point.',
  captureWrongStone: 'That captures a stone, but not the marked one.',
  atariMissed: 'That leaves the group with {n} liberties. Atari means exactly one liberty left.',
  saveMissed: 'The marked group still has only {n} liberty. Extend to a point that gives it more.',
  twoEyesMissed: 'That does not give the group two separate eyes, so it can still be captured.',
  legalPoint: 'You can play there. Look for the point where a stone would not be allowed.',
  passTooEarly: 'Not yet: there is still a good move on the board. Look again.',
  noPassNeeded:
    'Nothing here is worth playing: every empty point is already settled. Pass instead.',
  noPointToTap: 'Tap the board point, or press Pass.',
} as const;

export type ReasonKey = keyof typeof REASONS;
const reason = (key: ReasonKey, params?: Record<string, string | number>): Reason => ({
  text: REASONS[key],
  ...(params ? { params } : {}),
});

const rejectionReason = (why: MoveRejection | 'off-board'): Reason => {
  switch (why) {
    case 'occupied':
      return reason('occupied');
    case 'suicide':
      return reason('suicide');
    case 'superko':
      return reason('superko');
    default:
      return reason('offBoard');
  }
};

// --- positions ---------------------------------------------------------------------------------

export const exerciseBoard = (ex: Exercise): Board => boardFromRows(ex.rows);
export const exerciseSize = (ex: Exercise): number => ex.rows.length;
export const pointOfPt = (size: number, [x, y]: Pt): number => y * size + x;
export const ptOfPoint = (size: number, p: number): Pt => [p % size, Math.floor(p / size)];

/**
 * The game the exercise starts from: the diagram, with the `setup` moves played by the real rules,
 * and `toPlay` to move. Throws when a setup move is illegal (a broken exercise, caught by tests).
 */
export function exerciseGame(ex: Exercise): GameState {
  const board = exerciseBoard(ex);
  const size = board.size;
  const first = ex.setup?.[0]?.color ?? ex.toPlay;
  let state: GameState = {
    // The size is only a label here: the rules never read it. These boards are 5x5 to 9x9.
    config: { size: size as BoardSize, komi: ex.komi ?? 0.5, handicap: 0 },
    board,
    toPlay: colorOfSide(first),
    moves: [],
    captures: { black: 0, white: 0 },
    ko: -1,
    passes: 0,
    resignedBy: null,
    prev: null,
  };
  for (const move of ex.setup ?? []) {
    const turn: GameState = { ...state, toPlay: colorOfSide(move.color) };
    const next = move.at ? playStone(turn, pointOfPt(size, move.at)) : passTurn(turn);
    if (!next.ok) throw new Error(`Exercise ${ex.id}: a setup move is not legal (${next.reason}).`);
    state = next.state;
  }
  return { ...state, toPlay: colorOfSide(ex.toPlay) };
}

// --- what the rules say ------------------------------------------------------------------------

/** Every empty point the side to move may not play, with the rule that forbids it. */
export function illegalPoints(state: GameState): { point: number; why: MoveRejection }[] {
  const out: { point: number; why: MoveRejection }[] = [];
  const { cells } = state.board;
  for (let p = 0; p < cells.length; p++) {
    if (cells[p] !== EMPTY) continue;
    const r = playStone(state, p);
    if (!r.ok) out.push({ point: p, why: r.reason });
  }
  return out;
}

/** The empty points that are real eyes of the chain holding `point` (the opponent may not play there). */
export function eyePoints(board: Board, point: number): number[] {
  const color = board.get(point);
  if (color === EMPTY) return [];
  const { stones } = board.group(point);
  const inGroup = new Set(stones);
  const eyes: number[] = [];
  const t = board.topology;
  for (let p = 0; p < t.count; p++) {
    if (board.cells[p] !== EMPTY || !t.playable[p]) continue;
    const near = t.neighbors[p] as Int16Array;
    if (near.length === 0 || !near.every((n) => inGroup.has(n))) continue;
    if (!board.isLegal(p, opponent(color))) eyes.push(p);
  }
  return eyes;
}

/** Stones of every group of `side` that has exactly one liberty. */
export function stonesInAtari(board: Board, side: SideName): number[] {
  const out: number[] = [];
  const color = colorOfSide(side);
  const seen = new Set<number>();
  for (let p = 0; p < board.cells.length; p++) {
    if (board.cells[p] !== color || seen.has(p)) continue;
    const g = board.group(p);
    for (const s of g.stones) seen.add(s);
    if (g.liberties.length === 1) out.push(...g.stones);
  }
  return out.sort((a, b) => a - b);
}

/** Stones of every group of `side` that is unconditionally alive (Benson). */
export function stonesAlive(board: Board, side: SideName): number[] {
  const out: number[] = [];
  const color = colorOfSide(side);
  const seen = new Set<number>();
  for (let p = 0; p < board.cells.length; p++) {
    if (board.cells[p] !== color || seen.has(p)) continue;
    const g = board.group(p);
    for (const s of g.stones) seen.add(s);
    if (isUnconditionallyAlive(board, p)) out.push(...g.stones);
  }
  return out.sort((a, b) => a - b);
}

/** Does playing `point` reach the goal? `null` when the move is not legal. */
export function playReachesGoal(
  ex: PlayExercise,
  state: GameState,
  point: number,
): { ok: boolean; after: Board; captured: number[]; libertiesAfter: number } | null {
  const played = playStone(state, point);
  if (!played.ok) return null;
  const before = state.board;
  const after = played.state.board;
  const size = before.size;
  const captured: number[] = [];
  for (let p = 0; p < before.cells.length; p++) {
    if (before.cells[p] !== EMPTY && after.cells[p] === EMPTY) captured.push(p);
  }
  const target = ex.target ? pointOfPt(size, ex.target) : -1;
  const targetAlive = target >= 0 && after.get(target) !== EMPTY;
  const libertiesAfter = targetAlive ? after.libertyCount(target) : 0;
  let ok = false;
  switch (ex.goal) {
    case 'capture':
      ok = target >= 0 ? captured.includes(target) : captured.length > 0;
      break;
    case 'atari':
      ok = targetAlive && libertiesAfter === 1;
      break;
    case 'save':
      ok = targetAlive && libertiesAfter >= 2;
      break;
    case 'two-eyes':
      ok = targetAlive && isUnconditionallyAlive(after, target);
      break;
  }
  return { ok, after, captured, libertiesAfter };
}

/** Every legal move that reaches the goal, worked out by trying them all. */
export function computeSolutions(ex: Exercise): number[] {
  const state = exerciseGame(ex);
  const size = state.board.size;
  const out: number[] = [];
  switch (ex.kind) {
    case 'play':
      for (let p = 0; p < size * size; p++) {
        if (state.board.cells[p] === EMPTY && playReachesGoal(ex, state, p)?.ok) out.push(p);
      }
      return out;
    case 'find-illegal':
      return illegalPoints(state).map((i) => i.point);
    case 'tap-atari':
      return stonesInAtari(state.board, ex.side);
    case 'tap-alive':
      return stonesAlive(state.board, ex.side);
    default:
      return out;
  }
}

/** The expected answer of a "choose" exercise, from the scoring module and the board. */
export function expectedChoice(ex: ChooseExercise): Choice {
  const state = exerciseGame(ex);
  const score = areaScore(state.board, ex.komi ?? 0.5);
  switch (ex.ask) {
    case 'liberties':
      return ex.target ? state.board.libertyCount(pointOfPt(state.board.size, ex.target)) : 0;
    case 'black-points':
      return score.black;
    case 'white-points':
      return score.white;
    case 'black-territory':
      return score.blackTerritory;
    case 'winner':
      return score.winner === BLACK ? 'black' : 'white';
  }
}

// --- answering ---------------------------------------------------------------------------------

const verdict = (board: Board, over: Partial<Evaluation>): Evaluation => ({
  correct: false,
  board,
  lastMove: null,
  rings: [],
  reason: null,
  detail: null,
  result: null,
  ...over,
});

/** Judges one answer with the real rules. */
export function evaluateAnswer(ex: Exercise, answer: Answer): Evaluation {
  const state = exerciseGame(ex);
  const board = state.board;
  const size = board.size;

  if (ex.kind === 'choose') {
    if (answer.kind !== 'choice') return verdict(board, { reason: reason('noPointToTap') });
    return evaluateChoice(ex, state, answer.value);
  }

  if (ex.kind === 'pass') {
    if (answer.kind === 'pass') {
      const first = passTurn(state);
      const second = first.ok ? passTurn(first.state) : first;
      if (!second.ok || gameStatus(second.state) !== 'scoring') {
        return verdict(board, { reason: reason('passTooEarly') });
      }
      return verdict(board, { correct: true, result: gameResult(second.state) });
    }
    return verdict(board, { reason: reason('noPassNeeded') });
  }

  if (answer.kind === 'pass') {
    return verdict(board, { reason: reason('passTooEarly') });
  }
  if (answer.kind !== 'point') return verdict(board, { reason: reason('noPointToTap') });
  const point = answer.point;

  switch (ex.kind) {
    case 'tap-atari':
    case 'tap-alive': {
      const wanted = colorOfSide(ex.side);
      const colour = board.get(point);
      if (colour !== wanted) {
        return verdict(board, {
          reason: reason('wrongColour', {
            color: colour === BLACK ? 'Black' : colour === WHITE ? 'White' : '',
            wanted: ex.side === 'black' ? 'Black' : 'White',
          }),
        });
      }
      const group = board.group(point);
      if (ex.kind === 'tap-atari') {
        const correct = group.liberties.length === 1;
        return verdict(board, {
          correct,
          rings: group.liberties,
          reason: correct ? null : reason('notAtari', { n: group.liberties.length }),
        });
      }
      const correct = isUnconditionallyAlive(board, point);
      return verdict(board, {
        correct,
        rings: correct ? eyePoints(board, point) : [],
        reason: correct ? null : reason('notAlive'),
        detail: correct ? reason('aliveDetail') : null,
      });
    }

    case 'find-illegal': {
      const played = playStone(state, point);
      if (!played.ok) {
        return verdict(board, {
          correct: true,
          rings: [point],
          reason: null,
          detail: rejectionReason(played.reason),
        });
      }
      return verdict(board, { reason: reason('legalPoint') });
    }

    case 'play': {
      const outcome = playReachesGoal(ex, state, point);
      if (!outcome) {
        const played = playStone(state, point);
        return verdict(board, {
          reason: rejectionReason(played.ok ? 'off-board' : played.reason),
        });
      }
      const common = { board: outcome.after, lastMove: point };
      if (outcome.ok) return verdict(board, { ...common, correct: true });
      const known = ex.wrong?.find((w) => pointOfPt(size, w.move) === point);
      if (known) return verdict(board, { ...common, reason: { text: known.why } });
      switch (ex.goal) {
        case 'capture':
          return verdict(board, {
            ...common,
            reason: reason(outcome.captured.length > 0 ? 'captureWrongStone' : 'captureMissed'),
          });
        case 'atari':
          return verdict(board, {
            ...common,
            reason: reason('atariMissed', { n: outcome.libertiesAfter }),
          });
        case 'save':
          return verdict(board, {
            ...common,
            reason: reason('saveMissed', { n: outcome.libertiesAfter }),
          });
        case 'two-eyes':
          return verdict(board, { ...common, reason: reason('twoEyesMissed') });
      }
    }
  }
}

function evaluateChoice(ex: ChooseExercise, state: GameState, value: Choice): Evaluation {
  const board = state.board;
  const expected = expectedChoice(ex);
  const correct = value === expected;
  const score = areaScore(board, ex.komi ?? 0.5);
  switch (ex.ask) {
    case 'liberties': {
      const point = ex.target ? pointOfPt(board.size, ex.target) : -1;
      const libs = point >= 0 ? board.group(point).liberties : [];
      return verdict(board, {
        correct,
        rings: libs,
        reason: correct ? null : reason('libertiesCount', { n: libs.length }),
        detail: reason('libertiesDetail', { n: libs.length }),
      });
    }
    case 'black-points':
      return verdict(board, {
        correct,
        reason: correct
          ? null
          : reason('blackPoints', {
              stones: score.blackStones,
              territory: score.blackTerritory,
              total: score.black,
            }),
        detail: reason('blackPoints', {
          stones: score.blackStones,
          territory: score.blackTerritory,
          total: score.black,
        }),
      });
    case 'white-points':
      return verdict(board, {
        correct,
        reason: correct
          ? null
          : reason('whitePoints', {
              stones: score.whiteStones,
              territory: score.whiteTerritory,
              total: score.white,
            }),
        detail: reason('whitePoints', {
          stones: score.whiteStones,
          territory: score.whiteTerritory,
          total: score.white,
        }),
      });
    case 'black-territory':
      return verdict(board, {
        correct,
        reason: correct ? null : reason('blackTerritory', { n: score.blackTerritory }),
        detail: reason('blackTerritory', { n: score.blackTerritory }),
      });
    case 'winner':
      return verdict(board, {
        correct,
        reason: correct ? null : reason('winnerWrong'),
        detail: reason('winnerDetail', {
          black: score.black,
          white: score.white,
          komi: score.komi,
          total: score.white + score.komi,
        }),
      });
  }
}
