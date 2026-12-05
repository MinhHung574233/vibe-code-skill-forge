import { describe, expect, it } from 'vitest';
import { applyAlgorithm, parseAlgorithm } from '../../domain/cube';
import { F2L_CASES, f2lCaseCube, readSlot } from './f2lCases';

describe('basic F2L cases', () => {
  it('has ten cases with unique ids and solutions', () => {
    expect(F2L_CASES).toHaveLength(10);
    expect(new Set(F2L_CASES.map((c) => c.id)).size).toBe(10);
    expect(new Set(F2L_CASES.map((c) => c.setup)).size).toBe(10);
    for (const c of F2L_CASES) {
      expect(parseAlgorithm(c.setup), c.id).not.toBeNull();
      expect(parseAlgorithm(c.solution), c.id).not.toBeNull();
    }
  });

  it.each(F2L_CASES)('$id: the setup makes exactly the case described', (c) => {
    const slot = readSlot(f2lCaseCube(c));
    // The cross and the other three slots are untouched; only this pair is out of place.
    expect(slot.crossIntact).toBe(true);
    expect(slot.otherSlotsIntact).toBe(true);
    expect(slot.pairSolved).toBe(false);
    expect(slot.corner).toEqual({ at: c.corner.at, crossFaces: c.corner.crossFaces });
    expect(slot.edge).toEqual({ at: c.edge.at, frontFaces: c.edge.frontFaces });
  });

  it.each(F2L_CASES)('$id: the insert solves the pair and keeps the cross and other slots', (c) => {
    const after = readSlot(applyAlgorithm(f2lCaseCube(c), c.solution));
    expect(after.pairSolved).toBe(true);
    expect(after.crossIntact).toBe(true);
    expect(after.otherSlotsIntact).toBe(true);
    expect(parseAlgorithm(c.solution)!.length).toBeLessThanOrEqual(4);
  });
});
