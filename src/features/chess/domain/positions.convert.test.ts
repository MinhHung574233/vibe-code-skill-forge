import { describe, expect, it } from 'vitest';
import { POSITIONS, type TrainingPosition } from './positions';
import { playOut } from './testPlayout';

/**
 * "Convert an advantage": the engine, playing the extra-piece side, checkmates the engine inside the
 * move limit. These are whole games, so they sit in their own file and run in a separate worker.
 */
const convert = POSITIONS.filter((p) => p.category === 'convert' && p.goal.type === 'mate');

describe.each(convert.map((p) => [p.id, p] as const))('position %s', (_id, p: TrainingPosition) => {
  it('is won by the engine inside the move limit', () => {
    const run = playOut(p);
    expect(run.attempt.status, run.line).toEqual({ state: 'success', reason: 'checkmate' });
    expect(run.attempt.learnerMoves, run.line).toBeLessThanOrEqual(p.maxMoves);
  }, 600_000);
});
