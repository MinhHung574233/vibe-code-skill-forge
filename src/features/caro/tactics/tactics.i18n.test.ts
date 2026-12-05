import { afterEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { hintText } from './assist';
import { judgeMove } from './feedback';
import { boardOf, TIERS, windowOf, type PuzzleKind } from './model';
import { PUZZLES } from './puzzles';
import { kindLabel, promptOf, tierLabel, tierNote } from './text';

afterEach(() => setLanguagePreference('en'));

const KINDS: readonly PuzzleKind[] = [
  'five',
  'block-four',
  'open-four',
  'four-three',
  'double-three',
  'defend-three',
  'sequence',
  'defend-four-three',
];

function wording(): string[] {
  const out: string[] = [];
  for (const tier of TIERS) out.push(tierLabel(tier), tierNote(tier));
  for (const kind of KINDS) out.push(kindLabel(kind), promptOf(kind));
  for (const reason of [
    'five',
    'block-four',
    'open-four',
    'four-three',
    'builds-line',
    'engine',
  ] as const) {
    out.push(hintText(reason));
  }
  // The reason given for every answer and for a wrong tap in every puzzle
  for (const puzzle of PUZZLES) {
    const board = boardOf(puzzle);
    const view = windowOf(puzzle);
    out.push(judgeMove(puzzle, board, puzzle.answers[0]!).message);
    let wrong = 0;
    for (let r = view.top; r <= view.bottom && wrong < 2; r++) {
      for (let c = view.left; c <= view.right && wrong < 2; c++) {
        const index = r * puzzle.size + c;
        if (board.game.cells[index] === 0 && !puzzle.answers.includes(index)) {
          out.push(judgeMove(puzzle, board, index).message);
          wrong++;
        }
      }
    }
  }
  return out;
}

describe('Vietnamese for the tactics trainer', () => {
  it('translates every theme, prompt, hint and reason instead of showing English', () => {
    setLanguagePreference('en');
    const english = wording();
    setLanguagePreference('vi');
    const vietnamese = wording();
    expect(vietnamese).toHaveLength(english.length);
    const untranslated = english.filter((text, i) => text === vietnamese[i] && text.length > 12);
    expect([...new Set(untranslated)]).toEqual([]);
  });
});
