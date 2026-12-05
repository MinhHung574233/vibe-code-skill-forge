import { Chess } from 'chess.js';
import { ChessEngine, type Level } from './engine';
import { evaluateAttempt, sideAtPly, type Attempt, type TrainingPosition } from './positions';
import { playUci } from './rules';
import type { SearchLimits } from './search';
import { seededRandom } from './testRandom';

/**
 * Test helper: the engine plays a whole training position, as the learner and as the defender.
 * Searches are capped by depth and nodes (not by the clock), so a run is repeatable on any machine.
 */
export const LEARNER_LIMITS: SearchLimits = { maxDepth: 6, maxNodes: 40_000, maxTimeMs: 60_000 };
export const DEFENDER_LIMITS: SearchLimits = { maxDepth: 8, maxNodes: 100_000, maxTimeMs: 60_000 };

export interface Playout {
  attempt: Attempt;
  moves: string[];
  /** SAN of the moves, for failure messages. */
  line: string;
}

export function playOut(
  position: TrainingPosition,
  options: {
    learner?: SearchLimits;
    /** A search limit for the defender, or an engine level for the real (random) easy defender. */
    defender?: SearchLimits | Level;
    /** Learner moves after which to stop (the position's own limit by default). */
    stopAfter?: number;
  } = {},
): Playout {
  const engine = new ChessEngine();
  const defenderEngine = new ChessEngine();
  const random = seededRandom(7);
  const chess = new Chess(position.fen);
  const fens = [chess.fen()];
  const moves: string[] = [];
  const san: string[] = [];
  const learnerLimits = options.learner ?? LEARNER_LIMITS;
  const defender = options.defender ?? DEFENDER_LIMITS;

  for (;;) {
    const attempt = evaluateAttempt(position, moves);
    if (attempt.status.state !== 'playing' || attempt.learnerMoves >= (options.stopAfter ?? 1000)) {
      return { attempt, moves, line: san.join(' ') };
    }
    const mine = sideAtPly(position.fen, moves.length) === position.learner;
    const history = fens.slice(0, -1);
    let uci: string | null;
    if (mine) {
      uci = engine.search(chess.fen(), learnerLimits, history).move;
    } else if (typeof defender === 'string') {
      uci = defenderEngine.findMove({ fen: chess.fen(), level: defender, history, random }).move;
    } else {
      uci = defenderEngine.search(chess.fen(), defender, history).move;
    }
    if (!uci) return { attempt, moves, line: san.join(' ') };
    const played = playUci(chess, uci);
    if (!played) throw new Error(`illegal engine move ${uci}`);
    moves.push(uci);
    san.push(played.san);
    fens.push(chess.fen());
  }
}
