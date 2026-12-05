import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { toLocalDate } from '@/core/time/localDate';
import { setLanguagePreference } from '@/i18n/core';
import { cellName } from '../ui/labels';
import { boardOf, windowOf, type Puzzle } from './model';
import { TACTICS_STORAGE_KEY, dailyPuzzle, puzzlesOf } from './progress';
import { PUZZLES } from './puzzles';
import { TacticsScreen } from './TacticsScreen';

beforeEach(() => window.localStorage.clear());
afterEach(() => {
  cleanup();
  setLanguagePreference('en');
  window.localStorage.clear();
});

const renderScreen = () =>
  render(
    <MemoryRouter>
      <TacticsScreen />
    </MemoryRouter>,
  );

const cellButton = (puzzle: Puzzle, index: number) =>
  screen.getByRole('button', { name: new RegExp(`^${cellName(puzzle.size, index)}, `) });

/** An empty cell of the picture that is not an answer. */
function wrongCell(puzzle: Puzzle): number {
  const board = boardOf(puzzle);
  const view = windowOf(puzzle);
  for (let r = view.top; r <= view.bottom; r++) {
    for (let c = view.left; c <= view.right; c++) {
      const index = r * puzzle.size + c;
      if (board.game.cells[index] === 0 && !puzzle.answers.includes(index)) return index;
    }
  }
  throw new Error('no wrong cell');
}

const stored = () =>
  JSON.parse(window.localStorage.getItem(TACTICS_STORAGE_KEY) ?? '{}') as {
    solved?: string[];
    daily?: string[];
  };

describe('Tactics trainer', () => {
  it('lists the levels with how many puzzles are solved, and a daily puzzle', () => {
    renderScreen();
    expect(screen.getByRole('heading', { level: 1, name: 'Tactics' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Daily puzzle' })).toBeInTheDocument();
    for (const [label, tier] of [
      ['Easy', 'easy'],
      ['Medium', 'medium'],
      ['Hard', 'hard'],
      ['Blocked ends', 'blocked'],
    ] as const) {
      const row = screen.getByRole('button', { name: new RegExp(`^${label}`) });
      expect(row).toHaveTextContent(`Solved 0 of ${puzzlesOf(tier).length}`);
    }
    expect(screen.queryByRole('button', { name: /start|stop/i })).not.toBeInTheDocument();
  });

  it('shows a puzzle, explains a wrong tap, lets you retry, and accepts the answer', async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole('button', { name: /^Easy/ }));
    const first = puzzlesOf('easy')[0]!;
    expect(
      screen.getByRole('heading', { level: 2, name: `Puzzle 1 of ${puzzlesOf('easy').length}` }),
    ).toHaveFocus();

    await user.click(cellButton(first, wrongCell(first)));
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveTextContent('Not quite.');
    expect(status.textContent?.length ?? 0).toBeGreaterThan(30);
    expect(stored().solved ?? []).toEqual([]);

    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();

    await user.click(cellButton(first, first.answers[0]!));
    expect(screen.getByRole('status')).toHaveTextContent('Correct!');
    expect(stored().solved).toEqual([first.id]);
    expect(screen.getByText('Solved')).toBeInTheDocument();

    // one tap on to the next puzzle
    await user.click(screen.getByRole('button', { name: 'Next puzzle' }));
    expect(
      screen.getByRole('heading', { level: 2, name: `Puzzle 2 of ${puzzlesOf('easy').length}` }),
    ).toBeInTheDocument();
  });

  it('can reveal the answer, which does not count as solved', async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole('button', { name: /^Medium/ }));
    await user.click(screen.getByRole('button', { name: 'Show the answer' }));
    expect(screen.getByRole('status')).toHaveTextContent('Answer shown.');
    const first = puzzlesOf('medium')[0]!;
    expect(cellButton(first, first.answers[0]!)).toHaveAccessibleName(/correct move/);
    expect(stored().solved ?? []).toEqual([]);
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('every tap target stays reachable: cells in the cropped picture are buttons with names', async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole('button', { name: /^Hard/ }));
    const grid = screen.getByRole('grid');
    expect(within(grid).getAllByRole('button').length).toBeGreaterThanOrEqual(9 * 9 - 8);
  });

  it('plays the daily puzzle and remembers the day', async () => {
    const user = userEvent.setup();
    renderScreen();
    const today = toLocalDate(Date.now());
    const puzzle = dailyPuzzle(today)!;
    await user.click(screen.getByRole('button', { name: "Play today's puzzle" }));
    expect(screen.getByRole('heading', { level: 2, name: 'Daily puzzle' })).toBeInTheDocument();
    await user.click(cellButton(puzzle, puzzle.answers[0]!));
    expect(screen.getByRole('status')).toHaveTextContent('Correct!');
    expect(stored().daily).toEqual([today]);
    await user.click(screen.getByRole('button', { name: 'All levels' }));
    expect(screen.getByText('Solved today')).toBeInTheDocument();
  });

  it('remembers solved puzzles next time and counts them per level', async () => {
    const user = userEvent.setup();
    const first = renderScreen();
    await user.click(screen.getByRole('button', { name: /^Easy/ }));
    const puzzle = puzzlesOf('easy')[0]!;
    await user.click(cellButton(puzzle, puzzle.answers[0]!));
    first.unmount();
    renderScreen();
    expect(screen.getByRole('button', { name: /^Easy/ })).toHaveTextContent(
      `Solved 1 of ${puzzlesOf('easy').length}`,
    );
  });

  it('works in Vietnamese', async () => {
    setLanguagePreference('vi');
    const user = userEvent.setup();
    renderScreen();
    expect(screen.getByRole('heading', { level: 1, name: 'Chiến thuật' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Dễ/ }));
    const first = puzzlesOf('easy')[0]!;
    await user.click(cellButton(first, wrongCell(first)));
    expect(screen.getByRole('status')).toHaveTextContent('Chưa đúng.');
    expect(PUZZLES.length).toBeGreaterThan(0);
  });
});
