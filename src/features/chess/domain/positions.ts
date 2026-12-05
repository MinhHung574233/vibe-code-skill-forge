import { Chess, type Color } from 'chess.js';
import { PIECE_POINTS, gameEnd, materialBalance } from './rules';

/**
 * Training positions: curated start positions that each teach one skill and are played out against
 * the engine, with an explicit goal and a move limit. Everything checkable is checked by
 * positions.test.ts: the FENs are legal, the engine (playing the learner's side) reaches the goal
 * inside the limit against the engine's own best defence, and the goal check below is exhaustive.
 * Nothing here imports the i18n layer; the screens call `t()` on the English text.
 */

export type PositionCategory = 'mates' | 'pawns' | 'convert';

/** Order in which the categories are listed. */
export const CATEGORY_ORDER: readonly PositionCategory[] = ['mates', 'pawns', 'convert'];

/** English labels; `t()` is applied where they are shown. */
export const CATEGORY_LABELS: Readonly<Record<PositionCategory, string>> = {
  mates: 'Basic checkmates',
  pawns: 'Pawn endgames',
  convert: 'Convert an advantage',
};

export type PositionGoal =
  /** Checkmate the enemy king. */
  | { type: 'mate' }
  /** Promote a pawn and still own the new piece after the opponent has replied. */
  | { type: 'promote' }
  /** Be ahead by at least `lead` pawns of material (counted once the opponent has replied). */
  | { type: 'material'; lead: number };

export interface TrainingPosition {
  id: string;
  category: PositionCategory;
  /** English title, shown in the list and as the screen title. */
  title: string;
  fen: string;
  /** The side the learner plays; the engine plays the other one. */
  learner: Color;
  goal: PositionGoal;
  /** The learner's own moves allowed; running out of them fails the attempt. */
  maxMoves: number;
  /** One sentence: what the position teaches. */
  summary: string;
  /** What to do and why, in plain words, one step per entry. */
  ideas: readonly string[];
}

export const POSITIONS: readonly TrainingPosition[] = [
  {
    id: 'two-rooks',
    category: 'mates',
    title: 'Mate with two rooks',
    fen: '8/4k3/8/8/8/8/R7/1R2K3 w - - 0 1',
    learner: 'w',
    goal: { type: 'mate' },
    maxMoves: 8,
    summary:
      'Two rooks can checkmate a bare king without any help from the king: they work like a ladder.',
    ideas: [
      'Use one rook to cut the enemy king off from a whole rank so it cannot cross it.',
      'Check with the other rook on the next rank. The king has to step back.',
      'Repeat, one rook after the other, until the king is on the edge and a rook gives mate.',
      'Never leave a rook where the king can capture it for free.',
    ],
  },
  {
    id: 'queen-mate',
    category: 'mates',
    title: 'Mate with a queen and king',
    fen: '8/8/8/3k4/8/8/8/2Q1K3 w - - 0 1',
    learner: 'w',
    goal: { type: 'mate' },
    maxMoves: 15,
    summary:
      'A queen and king beat a lone king every time. The queen shrinks the space, the king finishes.',
    ideas: [
      'Place the queen a knight’s move away from the enemy king. It takes away squares without giving check.',
      'Keep shrinking the box the king is in, one step at a time, until it is on the edge.',
      'Bring your own king next to the action, two squares from the enemy king.',
      'Give mate with the queen, with your king helping to cover the escape squares.',
      'Before every move, check that the enemy king still has a legal move. If it has none and is not in check, the game is a draw (stalemate).',
    ],
  },
  {
    id: 'queen-mate-black',
    category: 'mates',
    title: 'Mate with a queen as Black',
    fen: '2q1k3/8/8/8/3K4/8/8/8 b - - 0 1',
    learner: 'b',
    goal: { type: 'mate' },
    maxMoves: 15,
    summary:
      'The same queen mate, played with Black. You move first, and your king and queen start at the top of the board.',
    ideas: [
      'The method is exactly the same: the queen keeps the enemy king in a shrinking box.',
      'Keep the queen a knight’s move away from the king, then bring your king closer.',
      'Give mate on the edge with the queen, your king helping to cover the escape squares.',
      'Watch for stalemate: leave the enemy king a legal move until the moment you give mate.',
    ],
  },
  {
    id: 'rook-mate',
    category: 'mates',
    title: 'Mate with a rook and king',
    fen: '8/8/3k4/8/8/8/8/R3K3 w - - 0 1',
    learner: 'w',
    goal: { type: 'mate' },
    maxMoves: 30,
    summary: 'Rook and king take longer than queen and king, but the method is always the same.',
    ideas: [
      'Use the rook to cut the enemy king off along a rank or a file, far enough away that it cannot attack the rook.',
      'Walk your king up so that it faces the enemy king with one square between them (the opposition).',
      'Then check with the rook from a distance. The enemy king has to step back toward the edge.',
      'Repeat until the king is on the edge, then give the final check with the rook while your king holds the squares in front of it.',
      'Do not leave the rook next to the enemy king unprotected, and watch out for stalemate.',
    ],
  },
  {
    id: 'two-bishops',
    category: 'mates',
    title: 'Mate with two bishops',
    fen: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1',
    learner: 'w',
    goal: { type: 'mate' },
    maxMoves: 40,
    summary:
      'Two bishops on squares of different colours can checkmate a bare king, but it needs patience.',
    ideas: [
      'Keep the bishops side by side on neighbouring diagonals. Together they make a wall the king cannot cross.',
      'Bring your king up behind the wall and push it forward to shrink the space the enemy king has.',
      'Drive the enemy king to the edge of the board, where it can be mated.',
      'Use your king to take the squares the bishops do not cover, and keep an eye on stalemate.',
    ],
  },
  {
    id: 'pawn-square',
    category: 'pawns',
    title: 'The rule of the square',
    fen: '8/8/4k3/P7/8/8/8/7K w - - 0 1',
    learner: 'w',
    goal: { type: 'promote' },
    maxMoves: 8,
    summary:
      'A quick way to see whether a pawn can run to the last rank before the enemy king catches it.',
    ideas: [
      'Imagine a square with the pawn and its promotion square on one side. Here it covers the a to d files, from rank 5 to rank 8.',
      'When it is your move and the enemy king is outside that square, it can never catch the pawn. Just push it.',
      'If the king can step into the square, your pawn can be caught, so you would need your own king to help.',
      'Once you promote, check that the new queen is not next to the enemy king, which could capture it.',
    ],
  },
  {
    id: 'pawn-key-squares',
    category: 'pawns',
    title: 'Reach a key square',
    fen: '8/5k2/8/3K4/4P3/8/8/8 w - - 0 1',
    learner: 'w',
    goal: { type: 'promote' },
    maxMoves: 15,
    summary:
      'In king and pawn against king, the attacker wins by getting the king to a key square in front of the pawn.',
    ideas: [
      'For a pawn on the fourth rank, like the one on e4, the key squares are the three squares two ranks in front of it: d6, e6 and f6.',
      'If your king reaches a key square, the pawn will promote whatever the defender does.',
      'So walk your king toward the key squares first. Pushing the pawn too early lets the defender block it.',
    ],
  },
  {
    id: 'pawn-opposition',
    category: 'pawns',
    title: 'Take the opposition',
    fen: '8/4k3/8/3K4/4P3/8/8/8 w - - 0 1',
    learner: 'w',
    goal: { type: 'promote' },
    maxMoves: 15,
    summary:
      'Kings are in opposition when they face each other with one square between them. Whoever has the move loses ground.',
    ideas: [
      'Move your king so that it faces the enemy king with one square between them and it is the enemy’s turn.',
      'Now the enemy king must step aside, and you can step forward to a key square in front of your pawn.',
      'Here Ke5 takes the opposition against the king on e7. Other moves let the defender hold the draw.',
      'After your king is in front of the pawn on a key square, push the pawn and promote.',
    ],
  },
  {
    id: 'rook-vs-pawns',
    category: 'convert',
    title: 'Rook against pawns',
    fen: '8/p4kp1/1p6/8/8/8/6K1/R7 w - - 0 1',
    learner: 'w',
    goal: { type: 'material', lead: 4 },
    maxMoves: 12,
    summary:
      'A rook wins pawns by attacking them along a rank or a file, especially the ones that nothing protects.',
    ideas: [
      'Look for the pawn that nothing protects, and capture it, with check if you can.',
      'Attack the next loose pawn straight away. Every pawn you win makes the others weaker.',
      'Keep your king safe, and do not let the rook be trapped by the pawns.',
    ],
  },
  {
    id: 'queen-up',
    category: 'convert',
    title: 'A queen up',
    fen: 'rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    learner: 'w',
    goal: { type: 'mate' },
    maxMoves: 80,
    summary: 'Black starts without a queen. Winning a won game cleanly is a skill of its own.',
    ideas: [
      'Do not rush. Develop all of your pieces, castle, and keep your king safe.',
      'Trade pieces when you can. With fewer enemy pieces, your extra queen counts for more.',
      'Check what the engine threatens before every move. A piece left hanging gives the advantage back.',
      'When the enemy king is exposed, use the queen with your other pieces to mate it.',
    ],
  },
  {
    id: 'queen-up-black',
    category: 'convert',
    title: 'A queen up as Black',
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w kq - 0 1',
    learner: 'b',
    goal: { type: 'mate' },
    maxMoves: 80,
    summary: 'White starts without a queen, and you play Black. The engine moves first.',
    ideas: [
      'Stay calm and develop every piece. You do not need a quick attack.',
      'Trade pieces when you can. The fewer pieces the engine has, the more your queen decides.',
      'Check what the engine threatens before every move, and never leave a piece hanging.',
      'When its king is short of defenders, bring the queen and the other pieces in for the mate.',
    ],
  },
  {
    id: 'rook-up',
    category: 'convert',
    title: 'A rook up',
    fen: 'rnbqkbn1/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQq - 0 1',
    learner: 'w',
    goal: { type: 'mate' },
    maxMoves: 90,
    summary:
      'Black starts without a rook. The extra rook is worth about five pawns, but it takes careful play to cash in.',
    ideas: [
      'Develop quickly and castle. The extra rook needs open files to be useful.',
      'Trade pieces rather than pawns. Fewer pieces make an extra rook stronger.',
      'Keep every piece protected and check each move for threats before you play it.',
      'Open a file for the rooks and go after the enemy king.',
    ],
  },
];

export function positionById(id: string): TrainingPosition | undefined {
  return POSITIONS.find((p) => p.id === id);
}

/** The position that follows `id` in the list (wrapping to the first), for "Next position". */
export function nextPosition(id: string): TrainingPosition | undefined {
  const index = POSITIONS.findIndex((p) => p.id === id);
  return index === -1 ? undefined : POSITIONS[(index + 1) % POSITIONS.length];
}

/* ---- the goal check ---- */

export type SuccessReason = 'checkmate' | 'promotion' | 'material';

export type FailReason =
  | 'out of moves'
  | 'checkmated'
  | 'stalemate'
  | 'insufficient material'
  | 'threefold repetition'
  | 'fifty-move rule'
  | 'pawn lost'
  | 'illegal move';

export type AttemptStatus =
  | { state: 'playing' }
  | { state: 'success'; reason: SuccessReason }
  | { state: 'failed'; reason: FailReason };

export interface Attempt {
  status: AttemptStatus;
  /** Moves the learner has made so far (every move of the learner's colour). */
  learnerMoves: number;
  movesLeft: number;
  /** Side to move now. */
  turn: Color;
  /** The learner's material lead in pawns (negative when behind). */
  lead: number;
}

/** What a side owns besides its king and pawns, in pawns. */
export function pieceMaterial(chess: Chess, color: Color): number {
  let total = 0;
  for (const row of chess.board()) {
    for (const piece of row) {
      if (piece && piece.color === color && piece.type !== 'p' && piece.type !== 'k') {
        total += PIECE_POINTS[piece.type];
      }
    }
  }
  return total;
}

function pawnCount(chess: Chess, color: Color): number {
  let total = 0;
  for (const row of chess.board()) {
    for (const piece of row) if (piece && piece.color === color && piece.type === 'p') total++;
  }
  return total;
}

const DRAW_REASONS: Readonly<Record<string, FailReason>> = {
  stalemate: 'stalemate',
  'insufficient material': 'insufficient material',
  'threefold repetition': 'threefold repetition',
  'fifty-move rule': 'fifty-move rule',
};

/**
 * Where an attempt stands after `moves` (UCI, from the position's FEN). The goal is checked only
 * when it is the learner's turn again, so the opponent's reply counts: a promoted queen that is
 * captured at once is not a success, and a capture that is recaptured does not count as material.
 * Checkmate of the enemy king always succeeds, whatever the goal.
 */
export function evaluateAttempt(position: TrainingPosition, moves: readonly string[]): Attempt {
  const { learner, goal, maxMoves } = position;
  const start = new Chess(position.fen);
  const startPieces = pieceMaterial(start, learner);
  const chess = new Chess(position.fen);
  let learnerMoves = 0;
  let promoted = false;

  const attempt = (status: AttemptStatus): Attempt => ({
    status,
    learnerMoves,
    movesLeft: Math.max(0, maxMoves - learnerMoves),
    turn: chess.turn(),
    lead: (learner === 'w' ? 1 : -1) * materialBalance(chess.fen()),
  });

  for (const uci of moves) {
    try {
      const move = chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        ...(uci.length > 4 ? { promotion: uci[4] } : {}),
      });
      if (move.color === learner) {
        learnerMoves++;
        if (move.promotion) promoted = true;
      }
    } catch {
      return attempt({ state: 'failed', reason: 'illegal move' });
    }
  }

  const end = gameEnd(chess);
  if (end.over) {
    if (end.winner === learner) return attempt({ state: 'success', reason: 'checkmate' });
    if (end.winner !== null) return attempt({ state: 'failed', reason: 'checkmated' });
    // a bare king left after the pawn fell is "the pawn was lost", not a drawn game
    if (
      goal.type === 'promote' &&
      pawnCount(chess, learner) === 0 &&
      pieceMaterial(chess, learner) <= startPieces
    ) {
      return attempt({ state: 'failed', reason: 'pawn lost' });
    }
    return attempt({ state: 'failed', reason: DRAW_REASONS[end.reason] ?? 'stalemate' });
  }

  const myTurn = chess.turn() === learner;
  const lead = (learner === 'w' ? 1 : -1) * materialBalance(chess.fen());
  if (goal.type === 'promote') {
    const hasNewPiece = pieceMaterial(chess, learner) > startPieces;
    if (promoted && myTurn && hasNewPiece)
      return attempt({ state: 'success', reason: 'promotion' });
    if (pawnCount(chess, learner) === 0 && !hasNewPiece) {
      return attempt({ state: 'failed', reason: 'pawn lost' });
    }
  } else if (goal.type === 'material' && myTurn && lead >= goal.lead) {
    return attempt({ state: 'success', reason: 'material' });
  }

  if (myTurn && learnerMoves >= maxMoves)
    return attempt({ state: 'failed', reason: 'out of moves' });
  return attempt({ state: 'playing' });
}

/** Side that moves at index `ply` of a game that starts from `fen`. */
export function sideAtPly(fen: string, ply: number): Color {
  const first = (fen.split(' ')[1] ?? 'w') === 'b' ? 'b' : 'w';
  return ply % 2 === 0 ? first : first === 'w' ? 'b' : 'w';
}

/**
 * Take-back: the moves up to the learner's previous turn (the engine's reply and the learner's last
 * move are both removed). Null when the learner has not moved yet.
 */
export function movesAfterTakeBack(
  position: TrainingPosition,
  moves: readonly string[],
): readonly string[] | null {
  const mine = moves.flatMap((_, i) =>
    sideAtPly(position.fen, i) === position.learner ? [i] : [],
  );
  const last = mine.at(-1);
  return last === undefined ? null : moves.slice(0, last);
}

/** "1. Ke5 Kd7 2. Kf6", numbered from the position's own move number. */
export function formatMoveList(fen: string, sans: readonly string[]): string {
  const fullmove = Number(fen.split(' ')[5] ?? '1') || 1;
  const blackFirst = sideAtPly(fen, 0) === 'b';
  const parts: string[] = [];
  sans.forEach((san, i) => {
    const whiteMove = sideAtPly(fen, i) === 'w';
    const number = fullmove + Math.floor((i + (blackFirst ? 1 : 0)) / 2);
    if (whiteMove) parts.push(`${number}. ${san}`);
    else parts.push(i === 0 ? `${number}... ${san}` : san);
  });
  return parts.join(' ');
}
