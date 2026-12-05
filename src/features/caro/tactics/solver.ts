import { otherStone, type Stone } from '../domain/board';
import { wouldWin, type CaroRule } from '../domain/rules';
import { mulberry32 } from '../domain/rng';

/**
 * A small threat-space solver for Caro, used to PROVE the tactics puzzles and to explain moves.
 * It plays by the real rules (`wouldWin` is the game's own win test, so 'freestyle' and 'blocked
 * ends' are both honoured, walls and blocked squares included).
 *
 * What "wins by force" means here, in plain terms: the attacker only ever plays FOURS (a move
 * after which a five is threatened). After each four the defender may play ANY cell that stops
 * every five (this includes walling in a run under the 'blocked' rule, not just filling the
 * finishing cell). The chain ends in a four the defender cannot stop with one move (an open four
 * or two fours at once). The search is sound but not complete: when the defender's reply makes a
 * four of their own, the line is treated as not proven. So "proven" is a true statement and "not
 * proven" means only that this solver found nothing.
 */

export interface Position {
  readonly size: number;
  readonly rule: CaroRule;
  /** 0 empty, 1 / 2 stones, 3 blocked. The solver puts stones on it and always takes them back. */
  readonly cells: Uint8Array;
}

/** How a winning move wins, from the quickest to the slowest. */
export type WinKind = 'five' | 'open-four' | 'four-three' | 'sequence' | 'double-three';

export interface WinMove {
  readonly move: number;
  readonly kind: WinKind;
}

export interface SolveOptions {
  /** The most consecutive fours tried (the last one, the unstoppable one, counts). Default 4. */
  maxFours?: number;
  /** Also look for quiet double threats (3-3), which is slower. Default true. */
  quiet?: boolean;
}

const DIRECTIONS: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

// ---------------------------------------------------------------------------------------------
// Cheap board queries (no allocation in the hot ones)
// ---------------------------------------------------------------------------------------------

const STAMP = new Int32Array(19 * 19);
let stampGeneration = 0;

/** Empty cells within `radius` (Chebyshev) of a stone, of one colour when `of` is given. Unsorted. */
function nearCells(cells: Uint8Array, size: number, radius: number, of?: Stone): number[] {
  const generation = ++stampGeneration;
  const out: number[] = [];
  for (let i = 0; i < cells.length; i++) {
    const value = cells[i];
    if (of === undefined ? value !== 1 && value !== 2 : value !== of) continue;
    const row = Math.floor(i / size);
    const col = i % size;
    for (let dr = -radius; dr <= radius; dr++) {
      const r = row + dr;
      if (r < 0 || r >= size) continue;
      for (let dc = -radius; dc <= radius; dc++) {
        const c = col + dc;
        if (c < 0 || c >= size) continue;
        const j = r * size + c;
        if (cells[j] === 0 && STAMP[j] !== generation) {
          STAMP[j] = generation;
          out.push(j);
        }
      }
    }
  }
  return out;
}

/** Empty cells within `radius` of a stone, in board order. */
export function cellsNear(cells: Uint8Array, size: number, radius: number, of?: Stone): number[] {
  return nearCells(cells, size, radius, of).sort((a, b) => a - b);
}

/** Every empty cell where `stone` would make a winning five next move (unsorted). */
function fives(cells: Uint8Array, size: number, rule: CaroRule, stone: Stone): number[] {
  const generation = ++stampGeneration;
  const out: number[] = [];
  for (let i = 0; i < cells.length; i++) {
    if (cells[i] !== stone) continue;
    const row = Math.floor(i / size);
    const col = i % size;
    for (let dr = -1; dr <= 1; dr++) {
      const r = row + dr;
      if (r < 0 || r >= size) continue;
      for (let dc = -1; dc <= 1; dc++) {
        const c = col + dc;
        if (c < 0 || c >= size) continue;
        const j = r * size + c;
        if (cells[j] === 0 && STAMP[j] !== generation) {
          STAMP[j] = generation;
          if (wouldWin(cells, size, j, stone, rule)) out.push(j);
        }
      }
    }
  }
  return out;
}

/** Whether `stone` has any five to play (stops at the first). */
function hasFive(cells: Uint8Array, size: number, rule: CaroRule, stone: Stone): boolean {
  const generation = ++stampGeneration;
  for (let i = 0; i < cells.length; i++) {
    if (cells[i] !== stone) continue;
    const row = Math.floor(i / size);
    const col = i % size;
    for (let dr = -1; dr <= 1; dr++) {
      const r = row + dr;
      if (r < 0 || r >= size) continue;
      for (let dc = -1; dc <= 1; dc++) {
        const c = col + dc;
        if (c < 0 || c >= size) continue;
        const j = r * size + c;
        if (cells[j] === 0 && STAMP[j] !== generation) {
          STAMP[j] = generation;
          if (wouldWin(cells, size, j, stone, rule)) return true;
        }
      }
    }
  }
  return false;
}

const LINE = new Int8Array(9);

/**
 * Fills LINE with the nine cells along a direction centred on `m` (which counts as `stone`):
 * 0 empty, 1 the stone, 2 anything else that blocks, 3 off the board.
 */
function readLine(
  cells: Uint8Array,
  size: number,
  stone: Stone,
  m: number,
  dr: number,
  dc: number,
): void {
  const row = Math.floor(m / size);
  const col = m % size;
  for (let k = -4; k <= 4; k++) {
    const r = row + k * dr;
    const c = col + k * dc;
    if (r < 0 || r >= size || c < 0 || c >= size) LINE[k + 4] = 3;
    else if (k === 0) LINE[4] = 1;
    else {
      const value = cells[r * size + c];
      LINE[k + 4] = value === 0 ? 0 : value === stone ? 1 : 2;
    }
  }
}

/** The best window of five along LINE: most own stones with no blocker or edge in it, else -1. */
function bestWindow(): { mine: number; empty: number }[] {
  const out: { mine: number; empty: number }[] = [];
  for (let start = 0; start <= 4; start++) {
    let mine = 0;
    let empty = 0;
    let ok = true;
    for (let k = start; k < start + 5; k++) {
      const v = LINE[k];
      if (v === 1) mine++;
      else if (v === 0) empty++;
      else {
        ok = false;
        break;
      }
    }
    if (ok) out.push({ mine, empty });
  }
  return out;
}

/** Cheap necessary test: a stone of `stone` on `m` leaves four of five cells of some window filled. */
export function makesFourAt(cells: Uint8Array, size: number, stone: Stone, m: number): boolean {
  for (const [dr, dc] of DIRECTIONS) {
    readLine(cells, size, stone, m, dr, dc);
    for (let start = 0; start <= 4; start++) {
      let mine = 0;
      let ok = true;
      for (let k = start; k < start + 5; k++) {
        const v = LINE[k];
        if (v === 1) mine++;
        else if (v !== 0) {
          ok = false;
          break;
        }
      }
      if (ok && mine === 4) return true;
    }
  }
  return false;
}

/** How many directions give `stone` on `m` at least three stones in an open window of five. */
function threeDirections(cells: Uint8Array, size: number, stone: Stone, m: number): number {
  let lines = 0;
  for (const [dr, dc] of DIRECTIONS) {
    readLine(cells, size, stone, m, dr, dc);
    if (bestWindow().some((w) => w.mine >= 3)) lines++;
  }
  return lines;
}

/** Whether any side has three stones in an open window of five: otherwise nothing is going on. */
export function hasThreat(cells: Uint8Array, size: number): boolean {
  for (let i = 0; i < cells.length; i++) {
    const stone = cells[i];
    if (stone !== 1 && stone !== 2) continue;
    for (const [dr, dc] of DIRECTIONS) {
      readLine(cells, size, stone, i, dr, dc);
      if (bestWindow().some((w) => w.mine >= 3)) return true;
    }
  }
  return false;
}

/**
 * The moves of the defender that leave `attacker` none of `threats` (cells where it would make
 * five). Exact: under the free rule only the finishing cell itself can help; under blocked ends a
 * stone can also wall in a run, but only on one of the lines through the first threat.
 */
function stoppers(
  cells: Uint8Array,
  size: number,
  rule: CaroRule,
  attacker: Stone,
  threats: readonly number[],
): number[] {
  const first = threats[0];
  if (first === undefined) return [];
  if (rule === 'freestyle') return threats.length === 1 ? [first] : [];
  const defender = otherStone(attacker);
  const row = Math.floor(first / size);
  const col = first % size;
  const candidates = [first];
  for (const [dr, dc] of DIRECTIONS) {
    for (let step = -9; step <= 9; step++) {
      const r = row + step * dr;
      const c = col + step * dc;
      if (step === 0 || r < 0 || r >= size || c < 0 || c >= size) continue;
      if (cells[r * size + c] === 0) candidates.push(r * size + c);
    }
  }
  const out: number[] = [];
  for (const d of candidates) {
    cells[d] = defender;
    let stopped = true;
    for (const t of threats) {
      if (t !== d && wouldWin(cells, size, t, attacker, rule)) {
        stopped = false;
        break;
      }
    }
    cells[d] = 0;
    if (stopped) out.push(d);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The search
// ---------------------------------------------------------------------------------------------

const ZOBRIST_SIZE = 19 * 19 * 3;
const Z1 = new Int32Array(ZOBRIST_SIZE);
const Z2 = new Int32Array(ZOBRIST_SIZE);
{
  const random = mulberry32(0xca120);
  for (let i = 0; i < ZOBRIST_SIZE; i++) {
    Z1[i] = Math.floor(random() * 0x100000000) | 0;
    Z2[i] = Math.floor(random() * 0x100000000) | 0;
  }
}

/** One search: the scratch cells, a running hash of them, and the proofs already found. */
class Search {
  hash1 = 0;
  hash2 = 0;
  private readonly memo = new Map<string, boolean>();

  constructor(
    readonly cells: Uint8Array,
    readonly size: number,
    readonly rule: CaroRule,
  ) {
    cells.forEach((value, i) => {
      if (value !== 0) this.toggle(i, value);
    });
  }

  private toggle(i: number, value: number): void {
    this.hash1 ^= Z1[i * 3 + value - 1]!;
    this.hash2 ^= Z2[i * 3 + value - 1]!;
  }

  put(i: number, stone: Stone): void {
    this.cells[i] = stone;
    this.toggle(i, stone);
  }

  take(i: number, stone: Stone): void {
    this.cells[i] = 0;
    this.toggle(i, stone);
  }

  five(stone: Stone): number[] {
    return fives(this.cells, this.size, this.rule, stone);
  }

  hasFive(stone: Stone): boolean {
    return hasFive(this.cells, this.size, this.rule, stone);
  }

  /** `attacker` to move: wins at once, or by a chain of at most `fours` fours. */
  chain(attacker: Stone, fours: number): boolean {
    if (this.hasFive(attacker)) return true;
    if (fours <= 0) return false;
    const key = `${this.hash1},${this.hash2},${attacker},${fours}`;
    const known = this.memo.get(key);
    if (known !== undefined) return known;
    const found = nearCells(this.cells, this.size, 2, attacker).some(
      (m) => makesFourAt(this.cells, this.size, attacker, m) && this.fourWins(attacker, m, fours),
    );
    this.memo.set(key, found);
    return found;
  }

  /** After `m` by `attacker`: does a chain of at most `fours` fours (this one first) win by force? */
  fourWins(attacker: Stone, m: number, fours: number): boolean {
    const defender = otherStone(attacker);
    this.put(m, attacker);
    try {
      const threats = this.five(attacker);
      if (threats.length === 0) return false;
      if (this.hasFive(defender)) return false;
      const replies = stoppers(this.cells, this.size, this.rule, attacker, threats);
      if (replies.length === 0) return true; // nothing stops it: open four, two fours, a wall too late
      if (fours <= 1) return false;
      for (const d of replies) {
        this.put(d, defender);
        let holds: boolean;
        try {
          holds = !this.hasFive(defender) && this.chain(attacker, fours - 1);
        } finally {
          this.take(d, defender);
        }
        if (!holds) return false;
      }
      return true;
    } finally {
      this.take(m, attacker);
    }
  }

  /** A quiet move (no four) after which every defender reply still lets `attacker` win with fours. */
  quietWins(attacker: Stone, m: number): boolean {
    const defender = otherStone(attacker);
    this.put(m, attacker);
    try {
      if (this.hasFive(attacker)) return false; // that is a four
      if (this.hasFive(defender)) return false;
      for (const d of this.replyCells()) {
        this.put(d, defender);
        let holds: boolean;
        try {
          holds = !this.hasFive(defender) && this.chain(attacker, 2);
        } finally {
          this.take(d, defender);
        }
        if (!holds) return false;
      }
      return true;
    } finally {
      this.take(m, attacker);
    }
  }

  /** Where the defender might reply, nearest the stones first; one far cell stands for "pass". */
  private replyCells(): number[] {
    const { cells, size } = this;
    const near = nearCells(cells, size, 5);
    const taken = new Set(near);
    let far = -1;
    for (let i = 0; i < cells.length && far < 0; i++) {
      if (cells[i] === 0 && !taken.has(i)) far = i;
    }
    const close = new Set(nearCells(cells, size, 1));
    return [...(far >= 0 ? [far] : []), ...close, ...near.filter((i) => !close.has(i))];
  }

  hasQuietWin(attacker: Stone): boolean {
    return nearCells(this.cells, this.size, 2, attacker).some(
      (m) =>
        threeDirections(this.cells, this.size, attacker, m) >= 2 && this.quietWins(attacker, m),
    );
  }

  kindOf(stone: Stone, m: number, maxFours: number, quiet: boolean): WinKind | null {
    const { cells, size, rule } = this;
    if (cells[m] !== 0) return null;
    if (wouldWin(cells, size, m, stone, rule)) return 'five';
    if (makesFourAt(cells, size, stone, m) && this.fourWins(stone, m, maxFours)) {
      for (let k = 1; k <= maxFours; k++) {
        if (this.fourWins(stone, m, k))
          return k === 1 ? 'open-four' : k === 2 ? 'four-three' : 'sequence';
      }
    }
    if (quiet && threeDirections(cells, size, stone, m) >= 2 && this.quietWins(stone, m)) {
      return 'double-three';
    }
    return null;
  }
}

const searchOf = (pos: Position): Search => new Search(pos.cells, pos.size, pos.rule);

// ---------------------------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------------------------

/** Every cell where `stone` would make a winning five next move, in board order. */
export function immediateWins(pos: Position, stone: Stone): number[] {
  return fives(pos.cells, pos.size, pos.rule, stone).sort((a, b) => a - b);
}

/** The moves after which the opponent of `mover` has no five to play (every relevant cell is tried). */
export function stopsFive(pos: Position, mover: Stone): number[] {
  const opponent = otherStone(mover);
  const threats = fives(pos.cells, pos.size, pos.rule, opponent);
  if (threats.length === 0) return [];
  return stoppers(pos.cells, pos.size, pos.rule, opponent, threats).sort((a, b) => a - b);
}

/** How a single move wins, or null when the solver finds no forced win after it. */
export function winKindOf(
  pos: Position,
  stone: Stone,
  m: number,
  options: SolveOptions = {},
): WinKind | null {
  return searchOf(pos).kindOf(stone, m, options.maxFours ?? 4, options.quiet ?? true);
}

/** All forced wins for `stone` to move (a five wins at once, so then only the fives are listed). */
export function findWins(pos: Position, stone: Stone, options: SolveOptions = {}): WinMove[] {
  const five = immediateWins(pos, stone);
  if (five.length > 0) return five.map((move) => ({ move, kind: 'five' as const }));
  const search = searchOf(pos);
  const maxFours = options.maxFours ?? 4;
  const quiet = options.quiet ?? true;
  const out: WinMove[] = [];
  for (const move of cellsNear(pos.cells, pos.size, 2, stone)) {
    const kind = search.kindOf(stone, move, maxFours, quiet);
    if (kind !== null) out.push({ move, kind });
  }
  return out;
}

function anyForcedWin(search: Search, stone: Stone, options: SolveOptions): boolean {
  if (search.chain(stone, options.maxFours ?? 3)) return true;
  return (options.quiet ?? true) && search.hasQuietWin(stone);
}

/** Whether `stone`, to move, has any forced win (five, fours chain, or a quiet double threat). */
export function hasForcedWin(pos: Position, stone: Stone, options: SolveOptions = {}): boolean {
  return anyForcedWin(searchOf(pos), stone, options);
}

/**
 * Moves for `defender` after which the opponent has no forced win (and no five). A defender four is
 * allowed when it is a real defence: the forced reply must leave the defender a defence again.
 * Cells within three of a stone are tried; farther ones cannot touch a threat.
 */
export function defenceMoves(pos: Position, defender: Stone, options: SolveOptions = {}): number[] {
  const search = searchOf(pos);
  return cellsNear(pos.cells, pos.size, 3).filter((m) => defends(search, defender, m, 1, options));
}

function defends(
  s: Search,
  defender: Stone,
  m: number,
  tempo: number,
  options: SolveOptions,
): boolean {
  const attacker = otherStone(defender);
  s.put(m, defender);
  try {
    if (wouldWin(s.cells, s.size, m, defender, s.rule)) return true;
    if (s.hasFive(attacker)) return false;
    const threats = s.five(defender);
    if (threats.length === 0) return !anyForcedWin(s, attacker, options);
    const replies = stoppers(s.cells, s.size, s.rule, defender, threats);
    if (replies.length === 0) return true;
    if (tempo <= 0) return false;
    for (const e of replies) {
      s.put(e, attacker);
      let holds: boolean;
      try {
        holds =
          !s.hasFive(attacker) &&
          nearCells(s.cells, s.size, 3).some((f) => defends(s, defender, f, tempo - 1, options));
      } finally {
        s.take(e, attacker);
      }
      if (!holds) return false;
    }
    return true;
  } finally {
    s.take(m, defender);
  }
}

/** What a move does, in facts that the feedback and the hint can put into words. */
export interface MoveFacts {
  /** The move makes a winning five. */
  readonly wins: boolean;
  /** The move makes five or more that the 'blocked ends' rule rejects. */
  readonly deadFive: boolean;
  /** Cells where the mover would make five next move. */
  readonly completions: readonly number[];
  /** Cells where the opponent would make five next move, after this move. */
  readonly opponentFives: readonly number[];
  /** A four the opponent cannot stop with one move. */
  readonly unstoppable: boolean;
  /** The completions all lie on one straight line through the move (an open four). */
  readonly oneLine: boolean;
}

function collinear(size: number, cells: readonly number[], through: number): boolean {
  const r0 = Math.floor(through / size);
  const c0 = through % size;
  const first = cells[0];
  if (first === undefined) return false;
  const dr = Math.sign(Math.floor(first / size) - r0);
  const dc = Math.sign((first % size) - c0);
  return cells.every((cell) => {
    const r = Math.floor(cell / size) - r0;
    const c = (cell % size) - c0;
    return dr * c === dc * r;
  });
}

export function describeMove(pos: Position, stone: Stone, m: number): MoveFacts {
  const { cells, size, rule } = pos;
  const opponent = otherStone(stone);
  if (cells[m] !== 0) {
    return {
      wins: false,
      deadFive: false,
      completions: [],
      opponentFives: [],
      unstoppable: false,
      oneLine: false,
    };
  }
  const wins = wouldWin(cells, size, m, stone, rule);
  const deadFive = !wins && rule === 'blocked' && wouldWin(cells, size, m, stone, 'freestyle');
  cells[m] = stone;
  try {
    const completions = fives(cells, size, rule, stone).sort((a, b) => a - b);
    const opponentFives = fives(cells, size, rule, opponent).sort((a, b) => a - b);
    const unstoppable =
      !wins &&
      completions.length > 0 &&
      opponentFives.length === 0 &&
      stoppers(cells, size, rule, stone, completions).length === 0;
    return {
      wins,
      deadFive,
      completions,
      opponentFives,
      unstoppable,
      oneLine: completions.length > 0 && collinear(size, completions, m),
    };
  } finally {
    cells[m] = 0;
  }
}
