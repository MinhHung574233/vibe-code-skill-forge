import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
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
} from './positions';
import { gameEnd } from './rules';

/** A small custom position for exercising the goal check. */
function custom(
  fen: string,
  goal: TrainingPosition['goal'],
  maxMoves: number,
  learner: 'w' | 'b' = 'w',
): TrainingPosition {
  return {
    id: 'custom',
    category: 'mates',
    title: 't',
    fen,
    learner,
    goal,
    maxMoves,
    summary: 's',
    ideas: [],
  };
}

describe('the position list', () => {
  it('has unique ids, every category, and text for each position', () => {
    expect(new Set(POSITIONS.map((p) => p.id)).size).toBe(POSITIONS.length);
    expect(POSITIONS.length).toBeGreaterThanOrEqual(10);
    for (const category of CATEGORY_ORDER) {
      expect(
        POSITIONS.some((p) => p.category === category),
        category,
      ).toBe(true);
      expect(CATEGORY_LABELS[category]).toBeTruthy();
    }
    for (const p of POSITIONS) {
      expect(p.title.length, p.id).toBeGreaterThan(3);
      expect(p.summary.length, p.id).toBeGreaterThan(20);
      expect(p.ideas.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.maxMoves, p.id).toBeGreaterThan(0);
    }
  });

  it.each(POSITIONS.map((p) => [p.id, p] as const))(
    '%s: the FEN is legal, nobody is already mated, and the goal is not already met',
    (_id, p) => {
      const chess = new Chess(p.fen); // throws on an illegal FEN
      expect(chess.isGameOver()).toBe(false);
      // the side that is not to move must not be in check (an unreachable position)
      const flipped = p.fen.replace(/ [wb] /, chess.turn() === 'w' ? ' b ' : ' w ');
      expect(new Chess(flipped).inCheck()).toBe(false);
      // both kings are on the board and the learner has pieces
      const pieces = chess.board().flat();
      expect(pieces.filter((x) => x?.type === 'k')).toHaveLength(2);
      expect(pieces.some((x) => x?.color === p.learner && x.type !== 'k')).toBe(true);
      expect(sideAtPly(p.fen, 0)).toBe(chess.turn());

      const attempt = evaluateAttempt(p, []);
      expect(attempt.status).toEqual({ state: 'playing' });
      expect(attempt.learnerMoves).toBe(0);
      expect(attempt.movesLeft).toBe(p.maxMoves);
      if (p.goal.type === 'material') expect(attempt.lead).toBeLessThan(p.goal.lead);
      if (chess.turn() === p.learner) expect(chess.moves().length).toBeGreaterThan(0);
    },
  );

  it('finds a position by id and wraps to the first one after the last', () => {
    expect(positionById('queen-mate')?.title).toBe('Mate with a queen and king');
    expect(positionById('nope')).toBeUndefined();
    const last = POSITIONS.at(-1) as TrainingPosition;
    expect(nextPosition(last.id)).toBe(POSITIONS[0]);
    expect(nextPosition(POSITIONS[0]?.id as string)).toBe(POSITIONS[1]);
    expect(nextPosition('nope')).toBeUndefined();
  });
});

describe('goal check: checkmate', () => {
  const back = custom('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', { type: 'mate' }, 2);

  it('succeeds on the move that mates, whatever the count so far', () => {
    const attempt = evaluateAttempt(back, ['a1a8']);
    expect(attempt.status).toEqual({ state: 'success', reason: 'checkmate' });
    expect(attempt.learnerMoves).toBe(1);
  });

  it('keeps playing while there is time, then fails when the moves run out', () => {
    expect(evaluateAttempt(back, ['g1h1']).status).toEqual({ state: 'playing' }); // engine to move
    expect(evaluateAttempt(back, ['g1h1', 'g8h8']).status).toEqual({ state: 'playing' }); // 1 of 2
    const out = evaluateAttempt(back, ['g1h1', 'g8h8', 'h1g1', 'h8g8']);
    expect(out.status).toEqual({ state: 'failed', reason: 'out of moves' });
    expect(out.movesLeft).toBe(0);
  });

  it('a mate on the very last allowed move still counts', () => {
    const one = custom(back.fen, { type: 'mate' }, 1);
    expect(evaluateAttempt(one, ['a1a8']).status).toEqual({
      state: 'success',
      reason: 'checkmate',
    });
  });

  it('fails when the learner is checkmated', () => {
    const start = custom(new Chess().fen(), { type: 'mate' }, 20);
    const result = evaluateAttempt(start, ['f2f3', 'e7e5', 'g2g4', 'd8h4']);
    expect(result.status).toEqual({ state: 'failed', reason: 'checkmated' });
  });

  it('fails with the right reason for each kind of draw', () => {
    const stalemate = custom('7k/8/6K1/8/8/8/8/5Q2 w - - 0 1', { type: 'mate' }, 20);
    expect(evaluateAttempt(stalemate, ['f1f7']).status).toEqual({
      state: 'failed',
      reason: 'stalemate',
    });

    const bishop = custom('7k/8/p7/8/2B5/8/8/4K3 w - - 0 1', { type: 'mate' }, 20);
    expect(evaluateAttempt(bishop, ['c4a6']).status).toEqual({
      state: 'failed',
      reason: 'insufficient material',
    });

    const rook = custom('7k/8/8/8/8/8/R7/K7 w - - 0 1', { type: 'mate' }, 40);
    const shuffle = ['a1b1', 'h8g8', 'b1a1', 'g8h8', 'a1b1', 'h8g8', 'b1a1', 'g8h8'];
    expect(evaluateAttempt(rook, shuffle.slice(0, 7)).status).toEqual({ state: 'playing' });
    expect(evaluateAttempt(rook, shuffle).status).toEqual({
      state: 'failed',
      reason: 'threefold repetition',
    });

    const fifty = custom('7k/8/8/8/8/8/R7/K7 w - - 99 80', { type: 'mate' }, 40);
    expect(evaluateAttempt(fifty, ['a1b1']).status).toEqual({
      state: 'failed',
      reason: 'fifty-move rule',
    });
  });

  it('reports an illegal move instead of throwing', () => {
    expect(evaluateAttempt(back, ['a1a9']).status).toEqual({
      state: 'failed',
      reason: 'illegal move',
    });
    expect(evaluateAttempt(back, ['e2e4']).status).toEqual({
      state: 'failed',
      reason: 'illegal move',
    });
  });

  it('works for a learner who plays Black and for a start with Black to move', () => {
    const black = positionById('queen-mate-black') as TrainingPosition;
    expect(evaluateAttempt(black, []).turn).toBe('b');
    const first = evaluateAttempt(black, ['c8c7']);
    expect(first.learnerMoves).toBe(1);
    expect(first.turn).toBe('w');
    const odds = positionById('queen-up-black') as TrainingPosition;
    expect(evaluateAttempt(odds, ['g1f3']).learnerMoves).toBe(0); // the engine's (White's) move
    expect(evaluateAttempt(odds, ['g1f3', 'e7e5']).learnerMoves).toBe(1);
  });
});

describe('goal check: promotion', () => {
  const square = positionById('pawn-square') as TrainingPosition;

  it('succeeds once the promoted piece has survived the opponent’s reply', () => {
    const toPromote = ['a5a6', 'e6e5', 'a6a7', 'e5d4'];
    expect(evaluateAttempt(square, toPromote).status).toEqual({ state: 'playing' });
    // promoted, but the opponent has not answered yet
    expect(evaluateAttempt(square, [...toPromote, 'a7a8q']).status).toEqual({ state: 'playing' });
    const done = evaluateAttempt(square, [...toPromote, 'a7a8q', 'd4e5']);
    expect(done.status).toEqual({ state: 'success', reason: 'promotion' });
    expect(done.learnerMoves).toBe(3);
  });

  it('an under-promotion to a rook counts, but a lone knight is only a draw', () => {
    const line = ['a5a6', 'e6e5', 'a6a7', 'e5d4'];
    const rook = evaluateAttempt(square, [...line, 'a7a8r', 'd4e5']);
    expect(rook.status).toEqual({ state: 'success', reason: 'promotion' });
    const knight = evaluateAttempt(square, [...line, 'a7a8n']);
    expect(knight.status).toEqual({ state: 'failed', reason: 'insufficient material' });
  });

  it('fails when the new queen is captured at once, or the pawn is taken', () => {
    const trap = custom('1k6/P7/K7/8/8/8/8/8 w - - 0 1', { type: 'promote' }, 10);
    expect(evaluateAttempt(trap, ['a7a8q']).status).toEqual({ state: 'playing' });
    expect(evaluateAttempt(trap, ['a7a8q', 'b8a8']).status).toEqual({
      state: 'failed',
      reason: 'pawn lost',
    });
    const lost = custom('8/8/8/8/8/4k3/4P3/7K b - - 0 1', { type: 'promote' }, 10);
    expect(evaluateAttempt(lost, ['e3e2']).status).toEqual({
      state: 'failed',
      reason: 'pawn lost',
    });
  });

  it('fails when the moves run out before the pawn promotes', () => {
    const short = custom(square.fen, { type: 'promote' }, 2);
    const out = evaluateAttempt(short, ['a5a6', 'e6e5', 'h1g2', 'e5d4']);
    expect(out.status).toEqual({ state: 'failed', reason: 'out of moves' });
  });

  it('checkmate also counts as success', () => {
    const mate = custom('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', { type: 'promote' }, 5);
    expect(evaluateAttempt(mate, ['a1a8']).status).toEqual({
      state: 'success',
      reason: 'checkmate',
    });
  });
});

describe('goal check: material', () => {
  const rook = positionById('rook-vs-pawns') as TrainingPosition;

  it('counts the lead only when it is the learner’s turn again', () => {
    expect(evaluateAttempt(rook, []).lead).toBe(2);
    const afterFirst = evaluateAttempt(rook, ['a1a7', 'f7e6']);
    expect(afterFirst.lead).toBe(3);
    expect(afterFirst.status).toEqual({ state: 'playing' });
    // the second pawn falls, but the opponent has not replied yet: not counted
    expect(evaluateAttempt(rook, ['a1a7', 'f7e6', 'a7a6', 'e6e5', 'a6b6']).status).toEqual({
      state: 'playing',
    });
    const done = evaluateAttempt(rook, ['a1a7', 'f7e6', 'a7a6', 'e6e5', 'a6b6', 'e5f5']);
    expect(done.lead).toBe(4);
    expect(done.status).toEqual({ state: 'success', reason: 'material' });
  });

  it('a capture that is recaptured is not a lead', () => {
    const trade = custom('4k3/8/8/3p4/8/8/3R4/4K3 w - - 0 1', { type: 'material', lead: 5 }, 5);
    expect(evaluateAttempt(trade, []).lead).toBe(4);
    // Rxd5 wins the pawn: lead 5 once Black has replied
    expect(evaluateAttempt(trade, ['d2d5', 'e8e7']).status).toEqual({
      state: 'success',
      reason: 'material',
    });
    const guarded = custom('4k3/8/4p3/3p4/8/8/3R4/4K3 w - - 0 1', { type: 'material', lead: 7 }, 5);
    // Rxd5 exd5 loses the rook: the lead falls instead of rising
    expect(evaluateAttempt(guarded, ['d2d5', 'e6d5']).lead).toBe(-1);
    expect(evaluateAttempt(guarded, ['d2d5', 'e6d5']).status).toEqual({ state: 'playing' });
  });

  it('a lead measured for Black is the mirror image', () => {
    const black = custom(
      '4k3/3r4/8/8/3P4/8/8/4K3 b - - 0 1',
      { type: 'material', lead: 5 },
      5,
      'b',
    );
    expect(evaluateAttempt(black, []).lead).toBe(4);
    expect(evaluateAttempt(black, ['d7d4', 'e1e2']).status).toEqual({
      state: 'success',
      reason: 'material',
    });
  });
});

describe('take-back and move list', () => {
  it('goes back to the learner’s previous turn, for either colour', () => {
    const white = positionById('queen-mate') as TrainingPosition;
    expect(movesAfterTakeBack(white, [])).toBeNull();
    expect(movesAfterTakeBack(white, ['c1c2'])).toEqual([]); // engine has not answered yet
    expect(movesAfterTakeBack(white, ['c1c2', 'd5e5', 'c2c3', 'e5f5'])).toEqual(['c1c2', 'd5e5']);

    const black = positionById('queen-mate-black') as TrainingPosition; // Black moves first
    expect(movesAfterTakeBack(black, ['c8c7', 'd4e3', 'c7c6', 'e3f3'])).toEqual(['c8c7', 'd4e3']);
    expect(movesAfterTakeBack(black, ['c8c7', 'd4e3'])).toEqual([]);

    const engineFirst = positionById('queen-up-black') as TrainingPosition;
    expect(movesAfterTakeBack(engineFirst, ['g1f3'])).toBeNull(); // never the engine's own move
    expect(movesAfterTakeBack(engineFirst, ['g1f3', 'e7e5'])).toEqual(['g1f3']);
  });

  it('numbers the moves from the position’s own move number and side', () => {
    expect(formatMoveList(new Chess().fen(), ['e4', 'e5', 'Nf3'])).toBe('1. e4 e5 2. Nf3');
    expect(formatMoveList('2q1k3/8/8/8/3K4/8/8/8 b - - 0 1', ['Qc7', 'Ke3', 'Qc6'])).toBe(
      '1... Qc7 2. Ke3 Qc6',
    );
    expect(formatMoveList('8/8/8/8/8/8/8/K6k w - - 0 31', ['Kb2', 'Kg2'])).toBe('31. Kb2 Kg2');
    expect(formatMoveList(new Chess().fen(), [])).toBe('');
  });

  it('knows which side moves at each ply', () => {
    expect(sideAtPly(new Chess().fen(), 0)).toBe('w');
    expect(sideAtPly(new Chess().fen(), 1)).toBe('b');
    expect(sideAtPly('2q1k3/8/8/8/3K4/8/8/8 b - - 0 1', 0)).toBe('b');
    expect(sideAtPly('2q1k3/8/8/8/3K4/8/8/8 b - - 0 1', 3)).toBe('w');
  });

  it('a stalemate position really is a draw for chess.js', () => {
    expect(gameEnd(new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'))).toMatchObject({ over: true });
  });
});
