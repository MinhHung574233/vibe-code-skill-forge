import { describe, expect, it } from 'vitest';
import { BLACK, Board, EMPTY, WHITE, type Color } from './board';
import {
  CAPTURE_SIZES,
  CAPTURE_TARGETS,
  chooseCaptureMove,
  groupsInAtari,
  legalCapturePoints,
  newCaptureGame,
  playCapture,
  suggestCaptureHint,
  type CaptureState,
} from './captureGo';
import { createRng } from './rng';

const at = (size: number, x: number, y: number): number => y * size + x;

/** A game state on a custom position, for rule tests. */
function position(rows: string[], toPlay: Color = BLACK, target: 1 | 3 = 1): CaptureState {
  const base = newCaptureGame(5, target);
  const board = Board.empty(5);
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === 'X') board.setStone(at(5, x, y), BLACK);
      if (ch === 'O') board.setStone(at(5, x, y), WHITE);
    }),
  );
  return { ...base, board, toPlay };
}

describe('Capture Go', () => {
  it('starts with a cross-cut in the middle and Black to move', () => {
    for (const size of CAPTURE_SIZES) {
      const g = newCaptureGame(size, 1);
      const c = Math.floor((size - 1) / 2);
      expect(g.toPlay).toBe(BLACK);
      expect(g.board.stoneCount(BLACK)).toBe(2);
      expect(g.board.stoneCount(WHITE)).toBe(2);
      expect(g.board.get(at(size, c, c))).toBe(BLACK);
      expect(g.board.get(at(size, c + 1, c))).toBe(WHITE);
      expect(g.winner).toBeNull();
      // nothing is in atari at the start
      expect(groupsInAtari(g.board, BLACK)).toEqual([]);
      expect(groupsInAtari(g.board, WHITE)).toEqual([]);
    }
  });

  it('the first side to reach the target wins, at once', () => {
    const g = position(['.X...', 'XO...', '.X...', '.....', '.....']);
    const r = playCapture(g, at(5, 2, 1));
    if (!r.ok) throw new Error('should be legal');
    expect(r.captured).toEqual([at(5, 1, 1)]);
    expect(r.state.captured).toEqual({ black: 1, white: 0 });
    expect(r.state.winner).toBe(BLACK);
    // the game is over: no more moves
    expect(playCapture(r.state, at(5, 4, 4))).toEqual({ ok: false, reason: 'over' });
    expect(legalCapturePoints(r.state)).toEqual([]);
  });

  it('with a target of three, one capture does not end the game', () => {
    const g = position(['.X...', 'XO...', '.X...', '.....', '.....'], BLACK, 3);
    const r = playCapture(g, at(5, 2, 1));
    if (!r.ok) throw new Error('should be legal');
    expect(r.state.captured.black).toBe(1);
    expect(r.state.winner).toBeNull();
    expect(r.state.toPlay).toBe(WHITE);
  });

  it('White wins by reaching the target too', () => {
    const g = position(['.O...', 'OX...', '.O...', '.....', '.....'], WHITE);
    const r = playCapture(g, at(5, 2, 1));
    if (!r.ok) throw new Error('should be legal');
    expect(r.state.winner).toBe(WHITE);
  });

  it('refuses suicide, an occupied point and the immediate ko retake', () => {
    const suicide = position(['.O...', 'O....', '.....', '.....', '.....']);
    expect(playCapture(suicide, 0)).toEqual({ ok: false, reason: 'suicide' });
    expect(playCapture(suicide, at(5, 1, 0))).toEqual({ ok: false, reason: 'occupied' });

    // a ko: Black takes at (3,2); White may not retake at (2,2) at once
    const ko = position(['.....', '..XO.', '.XO.O', '..XO.', '.....'], BLACK, 3);
    const took = playCapture(ko, at(5, 3, 2));
    if (!took.ok) throw new Error('should be legal');
    expect(took.state.ko).toBe(at(5, 2, 2));
    expect(playCapture(took.state, at(5, 2, 2))).toEqual({ ok: false, reason: 'ko' });
    expect(legalCapturePoints(took.state)).not.toContain(at(5, 2, 2));
  });

  it('a move that captures is never suicide', () => {
    const g = position(['..X..', '.XOX.', '.O.O.', '..O..', '.....'], BLACK, 3);
    const r = playCapture(g, at(5, 2, 2));
    expect(r.ok).toBe(true);
  });

  it('a side with no legal move ends the game on the captures so far (here level: a draw)', () => {
    // Black fills the last free point; the two eyes left are suicide for White
    const g = position(['.XXXX', 'XXXXX', 'XX.XX', 'XXXXX', 'XXXX.']);
    const r = playCapture(g, at(5, 2, 2));
    if (!r.ok) throw new Error('should be legal');
    expect(legalCapturePoints({ ...r.state, winner: null })).toEqual([]);
    expect(r.state.winner).toBe('draw');
  });
});

describe('the opponent', () => {
  it('always captures a stone in atari when it is being careful', () => {
    const g = position(['.O...', 'OX...', '.O...', '.....', '.....'], WHITE, 3);
    for (let seed = 1; seed <= 20; seed++) {
      expect(chooseCaptureMove(g, createRng(seed), 0)).toBe(at(5, 2, 1));
    }
  });

  it('saves its own group in atari by extending when it is being careful', () => {
    // White (1,1) is in atari; Black threatens (2,1). White extends there.
    const g = position(['.X...', 'XO...', '.X...', '.....', '.....'], WHITE, 3);
    for (let seed = 1; seed <= 10; seed++) {
      expect(chooseCaptureMove(g, createRng(seed), 0)).toBe(at(5, 2, 1));
    }
  });

  it('only ever plays legal moves, and it is a little careless', () => {
    const g = newCaptureGame(5, 3);
    const chosen = new Set<number>();
    for (let seed = 0; seed < 60; seed++) {
      const move = chooseCaptureMove({ ...g, toPlay: WHITE }, createRng(seed));
      expect(move).not.toBeNull();
      expect(legalCapturePoints({ ...g, toPlay: WHITE })).toContain(move);
      chosen.add(move as number);
    }
    expect(chosen.size).toBeGreaterThan(1); // some variety
  });

  it('plays whole games to a result and a careless engine can be beaten', () => {
    // Engine vs engine, both sizes and targets: every game ends, with a winner or a draw.
    for (const size of CAPTURE_SIZES) {
      for (const target of CAPTURE_TARGETS) {
        let state = newCaptureGame(size, target);
        const rng = createRng(size * 10 + target);
        for (let i = 0; i < 400 && state.winner === null; i++) {
          const move = chooseCaptureMove(state, rng, 0.25);
          if (move === null) break;
          const r = playCapture(state, move);
          expect(r.ok).toBe(true);
          if (!r.ok) break;
          state = r.state;
        }
        expect(state.winner).not.toBeNull();
        if (state.winner === BLACK || state.winner === WHITE) {
          const won = state.winner === BLACK ? state.captured.black : state.captured.white;
          expect(won).toBeGreaterThanOrEqual(target);
        }
      }
    }
  });

  it('suggests a hint that is a legal move, preferring the capture', () => {
    const g = position(['.X...', 'XO...', '.X...', '.....', '.....']);
    expect(suggestCaptureHint(g)).toBe(at(5, 2, 1));
    const start = newCaptureGame(7, 1);
    const hint = suggestCaptureHint(start);
    expect(hint).not.toBeNull();
    expect(legalCapturePoints(start)).toContain(hint);
    expect(start.board.get(hint as number)).toBe(EMPTY);
  });
});
