import { describe, expect, it } from 'vitest';
import { ChessEngine } from './engine';
import { POSITIONS, positionById, type TrainingPosition } from './positions';
import { mateDistance } from './search';
import { playOut } from './testPlayout';
import type { SearchLimits } from './search';

/**
 * The engine proves every position can be won: it plays the learner's side against the engine's
 * own best defence (and against the Easy defender) and must reach the goal inside the move limit.
 * The long "convert an advantage" games are in positions.convert.test.ts.
 */
const TIMEOUT = 240_000;
/** Pawn endings need a deeper search than the mates to see the promotion coming. */
const DEEP: SearchLimits = { maxDepth: 12, maxNodes: 800_000, maxTimeMs: 120_000 };
const limitsFor = (p: TrainingPosition) => (p.category === 'pawns' ? { learner: DEEP } : {});
const short = POSITIONS.filter((p) => p.category !== 'convert' || p.goal.type === 'material');

describe.each(short.map((p) => [p.id, p] as const))('position %s', (_id, p: TrainingPosition) => {
  it(
    'is won by the engine inside the move limit against the best defence',
    () => {
      const run = playOut(p, limitsFor(p));
      expect(run.attempt.status, run.line).toMatchObject({ state: 'success' });
      expect(run.attempt.learnerMoves, run.line).toBeLessThanOrEqual(p.maxMoves);
    },
    TIMEOUT,
  );

  it(
    'is also won against the Easy defender',
    () => {
      const run = playOut(p, { ...limitsFor(p), defender: 'easy' });
      expect(run.attempt.status, run.line).toMatchObject({ state: 'success' });
      expect(run.attempt.learnerMoves, run.line).toBeLessThanOrEqual(p.maxMoves);
    },
    TIMEOUT,
  );
});

describe('what the explanations claim', () => {
  const engine = new ChessEngine();

  it('two rooks mate by force within a few moves', () => {
    const p = positionById('two-rooks') as TrainingPosition;
    const result = engine.search(p.fen, { maxDepth: 10, maxNodes: 2_000_000, maxTimeMs: 60_000 });
    const mate = mateDistance(result.score);
    expect(mate).not.toBeNull();
    expect(mate as number).toBeGreaterThan(0);
    expect(mate as number).toBeLessThanOrEqual(p.maxMoves);
  });

  it('only Ke5 wins the opposition position; every other first move lets the defender draw', () => {
    const p = positionById('pawn-opposition') as TrainingPosition;
    const roots = engine.scoreRootMoves(p.fen, 14);
    const winning = roots.filter((r) => r.score >= 700).map((r) => r.move);
    expect(winning).toEqual(['d5e5']);
    for (const r of roots.filter((x) => x.move !== 'd5e5')) expect(r.score).toBeLessThan(400);
  });

  it('only Kd6 (a key square) wins the key-square position', () => {
    const p = positionById('pawn-key-squares') as TrainingPosition;
    const roots = engine.scoreRootMoves(p.fen, 14);
    expect(roots.filter((r) => r.score >= 700).map((r) => r.move)).toEqual(['d5d6']);
  });

  it('the pawn outside the square cannot be caught, so pushing it wins', () => {
    const p = positionById('pawn-square') as TrainingPosition;
    const roots = engine.scoreRootMoves(p.fen, 12);
    expect(roots.find((r) => r.move === 'a5a6')?.score).toBeGreaterThanOrEqual(700);
  });
});
