import { t } from '@/i18n/core';
import { otherStone, type Stone } from '../domain/board';
import type { BoardMark, ThreatLevel } from '../ui/boardMarks';
import {
  cellsNear,
  describeMove,
  immediateWins,
  makesFourAt,
  winKindOf,
  type Position,
} from './solver';

/**
 * ASSIST MODE for normal play. Everything here is computed with the same rules and solver the
 * tactics puzzles are proven with, from the cells alone (no engine call).
 */

export interface Threat {
  readonly index: number;
  /** Who would make it: the person ('you') or the computer ('opponent'). */
  readonly side: 'you' | 'opponent';
  readonly level: ThreatLevel;
}

/**
 * The empty cells where either side would, next move, make a five, a four the other cannot stop
 * (an open four, or two fours at once), or a four-three. Only cells that make a four can do any
 * of these, so the (cheap) four test runs first and the proofs only on those few cells.
 */
export function findThreats(pos: Position, human: Stone): Threat[] {
  const out: Threat[] = [];
  for (const stone of [human, otherStone(human)] as const) {
    const side = stone === human ? 'you' : 'opponent';
    const scratch: Position = { ...pos, cells: pos.cells.slice() };
    for (const index of cellsNear(scratch.cells, scratch.size, 2, stone)) {
      if (!makesFourAt(scratch.cells, scratch.size, stone, index)) continue;
      const kind = winKindOf(scratch, stone, index, { maxFours: 2, quiet: false });
      if (kind === 'five') out.push({ index, side, level: 'five' });
      else if (kind === 'open-four') out.push({ index, side, level: 'open-four' });
      else if (kind === 'four-three') out.push({ index, side, level: 'four-three' });
    }
  }
  return out;
}

/** Threats as board marks. A cell both sides want shows the person's own chance. */
export function threatMarks(threats: readonly Threat[]): BoardMark[] {
  const byCell = new Map<number, Threat>();
  for (const threat of threats) {
    const known = byCell.get(threat.index);
    if (!known || (known.side === 'opponent' && threat.side === 'you')) {
      byCell.set(threat.index, threat);
    }
  }
  return [...byCell.values()].map((threat) => ({ ...threat, kind: 'threat' as const }));
}

export type HintReason =
  'five' | 'block-four' | 'open-four' | 'four-three' | 'builds-line' | 'engine';

/** The most own stones in any window of five that holds no opposing stone or wall. */
function bestWindow(pos: Position, stone: Stone): number {
  const { cells, size } = pos;
  let best = 0;
  const lines: readonly (readonly [number, number])[] = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      for (const [dr, dc] of lines) {
        const endRow = row + 4 * dr;
        const endCol = col + 4 * dc;
        if (endRow < 0 || endRow >= size || endCol < 0 || endCol >= size) continue;
        let mine = 0;
        let clean = true;
        for (let k = 0; k < 5; k++) {
          const value = cells[(row + k * dr) * size + col + k * dc];
          if (value === stone) mine++;
          else if (value !== 0) {
            clean = false;
            break;
          }
        }
        if (clean && mine > best) best = mine;
      }
    }
  }
  return best;
}

/**
 * Why a move is a good one, said only when it is TRUE: it makes five, blocks the opponent's four,
 * makes an unstoppable four, makes a four-three, or (otherwise) it adds a stone to the strongest
 * line the person has. When none of those holds the answer is 'engine': the engine's pick.
 */
export function hintReason(pos: Position, stone: Stone, move: number): HintReason {
  const scratch: Position = { ...pos, cells: pos.cells.slice() };
  const facts = describeMove(scratch, stone, move);
  if (facts.wins) return 'five';
  const hadThreat = immediateWins(scratch, otherStone(stone)).length > 0;
  if (hadThreat && facts.opponentFives.length === 0) return 'block-four';
  if (facts.unstoppable) return 'open-four';
  if (winKindOf(scratch, stone, move, { maxFours: 2, quiet: false }) === 'four-three') {
    return 'four-three';
  }
  const before = bestWindow(scratch, stone);
  scratch.cells[move] = stone;
  const after = bestWindow(scratch, stone);
  return after > before && after >= 3 ? 'builds-line' : 'engine';
}

export function hintText(reason: HintReason): string {
  switch (reason) {
    case 'five':
      return t('This makes five in a row, so you win.');
    case 'block-four':
      return t("This blocks the opponent's four, so they cannot make five.");
    case 'open-four':
      return t('This makes a four the opponent cannot stop.');
    case 'four-three':
      return t(
        'This makes a four, so the opponent must block, and your second line then becomes a four they cannot stop.',
      );
    case 'builds-line':
      return t('This builds your strongest line.');
    case 'engine':
      return t('The engine rates this as the best move here.');
  }
}
