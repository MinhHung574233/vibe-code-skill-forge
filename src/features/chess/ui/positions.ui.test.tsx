import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider, type InitialEntry } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getDb } from '@/db/boot';
import { setLanguagePreference } from '@/i18n/core';
import { setupAppDatabase } from '@/test/appHarness';
import { loadGameDraft, recordOpeningRun, recordPositionRun } from '../data/chessRepository';
import type { MoveAnalysis, MoveSuggestion } from '../domain/coach';
import { OPENINGS, openingUci } from '../domain/openings';
import { POSITIONS } from '../domain/positions';
import { PUZZLES } from '../domain/puzzles';
import type { SearchResult } from '../domain/search';
import { ChessModule } from './ChessModule';

/** A scripted engine, as in coach.ui.test.tsx: the tests decide what the opponent and the coach say. */
const engine = vi.hoisted(() => ({
  findMove: vi.fn(),
  analyse: vi.fn(),
  suggest: vi.fn(),
}));

vi.mock('../workers/engineClient', () => ({
  createEngineClient: () => ({
    findMove: engine.findMove,
    analyse: engine.analyse,
    suggest: engine.suggest,
    dispose: () => undefined,
  }),
}));

setupAppDatabase('chess-positions-ui-test');

beforeEach(() => {
  window.localStorage.clear();
  engine.findMove.mockReset();
  engine.analyse.mockReset();
  engine.suggest.mockReset();
  engine.analyse.mockImplementation((_fen: string, move: string) =>
    Promise.resolve(analysis(move)),
  );
});
afterEach(() => {
  cleanup();
  setLanguagePreference('en');
});

function reply(move: string): SearchResult {
  return { move, score: 0, mateIn: null, depth: 1, nodes: 1, timeMs: 1, pv: [move] };
}

function analysis(move: string, over: Partial<MoveAnalysis> = {}): MoveAnalysis {
  return {
    playedUci: move,
    playedSan: move,
    bestUci: move,
    bestSan: move,
    bestScore: 100,
    playedScore: 100,
    bestMate: null,
    playedMate: null,
    lossCp: 0,
    grade: 'best',
    reasons: [],
    plan: null,
    depth: 6,
    ...over,
  };
}

/** The engine answers from a list, one move per request. */
function script(...moves: string[]) {
  const queue = [...moves];
  engine.findMove.mockImplementation(() => {
    const next = queue.shift();
    return next
      ? Promise.resolve(reply(next))
      : Promise.reject(new Error('no scripted reply left'));
  });
}

function renderAt(entry: InitialEntry) {
  const router = createMemoryRouter([{ path: 'practice/chess/*', element: <ChessModule /> }], {
    initialEntries: [entry],
  });
  render(<RouterProvider router={router} />);
  return router;
}

const square = (name: string) => screen.getByRole('button', { name: new RegExp(`^${name}, `) });
const movesText = () => screen.getByLabelText('Moves').textContent ?? '';
async function move(from: string, to: string) {
  await userEvent.click(square(from));
  await userEvent.click(square(to));
}

describe('positions list', () => {
  it('lists every position by category, with the goal, and links to it', async () => {
    await recordPositionRun(getDb(), 'queen-mate', 9, Date.now());
    renderAt('/practice/chess/positions');
    expect(await screen.findByRole('heading', { name: 'Practice positions' })).toBeInTheDocument();
    for (const heading of ['Basic checkmates', 'Pawn endgames', 'Convert an advantage']) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
    for (const p of POSITIONS) {
      const link = screen
        .getAllByRole('link')
        .find((a) => a.getAttribute('href') === `/practice/chess/positions/${p.id}`);
      expect(link, p.id).toBeDefined();
      expect(link).toHaveTextContent(p.title);
    }
    const done = await screen.findByRole('link', { name: /Mate with a queen and king/ });
    expect(done).toHaveTextContent('Checkmate the enemy king in at most 15 moves.');
    await waitFor(() => expect(done).toHaveTextContent('Completed · best: 9 moves'));
    expect(await screen.findByText(`1 of ${POSITIONS.length} positions completed.`)).toBeVisible();
  });

  it('sends an unknown position back to the list', async () => {
    renderAt('/practice/chess/positions/nonsense');
    expect(await screen.findByRole('heading', { name: 'Practice positions' })).toBeInTheDocument();
  });
});

describe('playing a position', () => {
  async function openTwoRooks() {
    renderAt('/practice/chess/positions/two-rooks');
    await screen.findByText('Move 1 of 8');
  }

  it('shows the goal and the idea, and lets the learner mate within the limit', async () => {
    // Rb6 Kd7 Ra7+ Kc8 Kd2 Kd8 Rb8#: the engine's replies are scripted
    script('e7d7', 'd7c8', 'c8d8');
    await openTwoRooks();
    expect(screen.getByText('Checkmate the enemy king in at most 8 moves.')).toBeInTheDocument();
    expect(screen.getByText('You play White.')).toBeInTheDocument();
    expect(screen.getByText('0 of 8 moves used')).toBeInTheDocument();
    const idea = screen.getByRole('region', { name: 'The idea' });
    expect(within(idea).getAllByRole('listitem').length).toBeGreaterThanOrEqual(3);

    await move('b1', 'b6');
    await screen.findByText('Move 2 of 8');
    expect(engine.analyse).toHaveBeenCalledWith(expect.stringContaining('R7'), 'b1b6', []);
    await move('a2', 'a7');
    await screen.findByText('Move 3 of 8');
    await move('e1', 'd2');
    await screen.findByText('Move 4 of 8');
    await move('b6', 'b8');

    const result = await screen.findByRole('region', { name: 'Goal reached' });
    expect(within(result).getByText('Checkmate! You did it in 4 moves.')).toBeInTheDocument();
    expect(within(result).getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(within(result).getByRole('button', { name: 'Next position' })).toBeInTheDocument();
    // the engine was asked for exactly its three replies, at the default (Hard) level
    expect(engine.findMove).toHaveBeenCalledTimes(3);
    expect(engine.findMove.mock.calls[0]?.[1]).toBe('hard');

    // progress is stored under position:<id>; nothing else changes
    await waitFor(async () =>
      expect(await getDb().puzzleProgress.get('position:two-rooks')).toMatchObject({
        solved: 1,
        attempts: 1,
        bestMoves: 4,
      }),
    );
    expect(await screen.findByText('Progress saved on this device.')).toBeInTheDocument();
    expect(await getDb().ratings.count()).toBe(0);
    expect(await getDb().sessions.count()).toBe(0);
    expect(await getDb().xpLedger.count()).toBe(0);
    expect(await getDb().gameRecords.count()).toBe(0);
    expect(await loadGameDraft(getDb())).toBeNull();
  });

  it('Next position opens the next one', async () => {
    script('e7d7', 'd7c8', 'c8d8');
    await openTwoRooks();
    await move('b1', 'b6');
    await screen.findByText('Move 2 of 8');
    await move('a2', 'a7');
    await screen.findByText('Move 3 of 8');
    await move('e1', 'd2');
    await screen.findByText('Move 4 of 8');
    await move('b6', 'b8');
    await userEvent.click(await screen.findByRole('button', { name: 'Next position' }));
    expect(
      await screen.findByRole('heading', { name: 'Mate with a queen and king' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Move 1 of 15')).toBeInTheDocument();
  });

  // the king walks along the first rank, so no position ever repeats
  const WALK: [string, string][] = [
    ['h1', 'g1'],
    ['g1', 'f1'],
    ['f1', 'e1'],
    ['e1', 'd1'],
    ['d1', 'c1'],
    ['c1', 'b1'],
    ['b1', 'a1'],
    ['a1', 'a2'],
  ];

  it('fails with a reason when the moves run out, records nothing, and Try again starts clean', async () => {
    engine.findMove.mockImplementation((fen: string) =>
      Promise.resolve(reply(fen.split(' ')[0]?.split('/')[2] === '4k3' ? 'e6e5' : 'e5e6')),
    );
    renderAt('/practice/chess/positions/pawn-square');
    await screen.findByText('Move 1 of 8');
    for (let i = 0; i < 8; i++) {
      await screen.findByText(`Move ${i + 1} of 8`);
      const [from, to] = WALK[i] as [string, string];
      await move(from, to);
    }
    const result = await screen.findByRole('region', { name: 'Not this time' });
    expect(
      within(result).getByText('You ran out of moves: the goal was not reached in 8 moves.'),
    ).toBeInTheDocument();
    expect(within(result).queryByText('Progress saved on this device.')).not.toBeInTheDocument();
    expect(await getDb().puzzleProgress.get('position:pawn-square')).toBeUndefined();
    // the board is read-only once the attempt is over
    expect(screen.queryByRole('button', { name: 'Show me a good move' })).not.toBeInTheDocument();

    await userEvent.click(within(result).getByRole('button', { name: 'Try again' }));
    await screen.findByText('Move 1 of 8');
    expect(movesText()).toContain('No moves yet');
    expect(square('a5')).toHaveAccessibleName(/white pawn/);
    expect(screen.queryByRole('region', { name: 'Not this time' })).not.toBeInTheDocument();
  });

  it('holds the engine back on a blunder, offers the better move, and take-back removes the move', async () => {
    script('e7d7');
    engine.analyse.mockResolvedValueOnce(
      analysis('b1b2', {
        bestUci: 'b1b6',
        bestSan: 'Rb6',
        lossCp: 400,
        grade: 'blunder',
        reasons: [{ code: 'hangs', piece: 'r', square: 'b2', reply: 'Kxb2' }],
      }),
    );
    await openTwoRooks();
    await move('b1', 'b2');
    const card = await screen.findByRole('region', { name: 'Coach' });
    expect(within(card).getByText('Blunder')).toBeInTheDocument();
    expect(within(card).getByText('A better move was Rb6.')).toBeInTheDocument();
    expect(screen.getByText('Take the move back, or continue')).toBeInTheDocument();
    expect(square('b1')).toHaveAccessibleName(/hint/);
    expect(square('b6')).toHaveAccessibleName(/hint/);
    await new Promise((r) => setTimeout(r, 40));
    expect(engine.findMove).not.toHaveBeenCalled();

    await userEvent.click(within(card).getByRole('button', { name: 'Take back and try again' }));
    await waitFor(() => expect(movesText()).toContain('No moves yet'));
    expect(screen.getByText('Move 1 of 8')).toBeInTheDocument();
    expect(engine.findMove).not.toHaveBeenCalled();
    expect(screen.getByText('0 of 8 moves used')).toBeInTheDocument();
  });

  it('with the coach off the engine answers at once and nothing is graded', async () => {
    script('e7d7');
    window.localStorage.setItem('chess-positions-coach', '0');
    await openTwoRooks();
    expect(screen.getByRole('checkbox', { name: 'Coach mode' })).not.toBeChecked();
    await move('b1', 'b6');
    await waitFor(() => expect(movesText()).toMatch(/1\. Rb6 Kd7/));
    expect(engine.analyse).not.toHaveBeenCalled();
  });

  it('a good move shows a verdict and never stops the learner', async () => {
    script('e7d7');
    await openTwoRooks();
    await move('b1', 'b6');
    await waitFor(() => expect(movesText()).toMatch(/1\. Rb6 Kd7/));
    expect(screen.getByText('Best move')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Continue' })).not.toBeInTheDocument();
  });

  it('never blocks when the check fails', async () => {
    script('e7d7');
    engine.analyse.mockRejectedValueOnce(new Error('worker died'));
    await openTwoRooks();
    await move('b1', 'b6');
    await waitFor(() => expect(movesText()).toMatch(/1\. Rb6 Kd7/));
  });

  it('shows a good move on request and outlines it', async () => {
    const suggestion: MoveSuggestion = {
      bestUci: 'b1b6',
      bestSan: 'Rb6',
      score: 900,
      mate: 4,
      plan: { kind: 'mate', moves: 4 },
      depth: 8,
    };
    engine.suggest.mockResolvedValueOnce(suggestion);
    await openTwoRooks();
    await userEvent.click(screen.getByRole('button', { name: 'Show me a good move' }));
    const card = await screen.findByRole('region', { name: 'Coach' });
    expect(within(card).getByText('Try Rb6.')).toBeInTheDocument();
    expect(square('b1')).toHaveAccessibleName(/hint/);
    expect(square('b6')).toHaveAccessibleName(/hint/);
  });

  it('uses the level the learner picks for the engine', async () => {
    script('e7d7');
    await openTwoRooks();
    await userEvent.click(screen.getByRole('radio', { name: 'Easy' }));
    await move('b1', 'b6');
    await waitFor(() => expect(engine.findMove).toHaveBeenCalled());
    expect(engine.findMove.mock.calls[0]?.[1]).toBe('easy');
  });

  it('a Black learner moves first, and the White engine moves first when it starts', async () => {
    script('d4e3');
    renderAt('/practice/chess/positions/queen-mate-black');
    await screen.findByText('Move 1 of 15');
    expect(engine.findMove).not.toHaveBeenCalled();
    expect(square('c8')).toHaveAccessibleName(/black queen/);
    await move('c8', 'c7');
    await waitFor(() => expect(movesText()).toMatch(/1\.\.\. Qc7 2\. Ke3/));
    cleanup();

    script('e2e4');
    engine.findMove.mockClear();
    engine.analyse.mockClear();
    renderAt('/practice/chess/positions/queen-up-black');
    await waitFor(() => expect(movesText()).toMatch(/1\. e4/));
    expect(engine.findMove).toHaveBeenCalledTimes(1);
    expect(engine.findMove.mock.calls[0]?.[0]).toContain('rnbqkbnr'); // the start position, White to move
    await screen.findByText('Move 1 of 80');
    // the engine's own opening move is never graded and never taken back
    expect(engine.analyse).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
  });
});

describe('positions in Vietnamese', () => {
  it('shows the list, the goal and the explanation in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/chess/positions/two-rooks');
    expect(
      await screen.findByRole('heading', { name: 'Chiếu hết bằng hai xe' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Chiếu hết vua đối phương trong tối đa 8 nước.')).toBeInTheDocument();
    expect(screen.getByText('Nước 1/8')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Ý tưởng' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Chế độ hướng dẫn' })).toBeInTheDocument();
  });
});

describe('puzzle themes', () => {
  async function solveAllExcept(...keep: string[]) {
    await getDb().puzzleProgress.bulkPut(
      PUZZLES.filter((p) => !keep.includes(p.id)).map((p) => ({
        puzzleId: p.id,
        game: 'chess' as const,
        solved: 1 as const,
        attempts: 1,
        lastAttemptAt: 1,
        solvedAt: 1,
      })),
    );
  }

  it('counts the solved puzzles per theme, suggests the weakest and filters on a tap', async () => {
    await solveAllExcept('m1-back-rank-rook', 't-fork-pawn');
    renderAt('/practice/chess/puzzles');
    const card = await screen.findByRole('region', { name: 'Themes' });
    const forks = PUZZLES.filter((p) => p.themes.includes('fork')).length;
    const mates = PUZZLES.filter((p) => p.themes.includes('mate-in-1')).length;
    expect(
      within(card).getByRole('button', { name: `Fork · ${forks - 1}/${forks}` }),
    ).toBeVisible();
    expect(
      within(card).getByRole('button', { name: `Mate in 1 · ${mates - 1}/${mates}` }),
    ).toBeVisible();
    expect(within(card).getByRole('button', { name: 'All themes' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    // back rank: 1 of its puzzles unsolved among 5-6 is a lower share than the large themes
    const suggestion = within(card).getByText(/^Weakest theme: /);
    expect(suggestion).toBeInTheDocument();

    // the only unsolved puzzles are the rook mate and the pawn fork: the tapped theme decides
    await userEvent.click(within(card).getByRole('button', { name: /^Mate in 1 · / }));
    expect(await screen.findByText(/White to move: find mate in 1/)).toBeInTheDocument();
    expect(square('a1')).toHaveAccessibleName(/white rook/);
    expect(within(card).getByRole('button', { name: /^Mate in 1 · / })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(within(card).getByText('Showing Mate in 1 puzzles only.')).toBeInTheDocument();

    await userEvent.click(within(card).getByRole('button', { name: /^Fork · / }));
    expect(await screen.findByText(/White to move: win material/)).toBeInTheDocument();
    expect(square('e3')).toHaveAccessibleName(/white pawn/);
  });

  it('opens on a theme from a link, and the weakest-theme button starts it', async () => {
    await solveAllExcept('m1-back-rank-rook', 't-fork-pawn');
    renderAt('/practice/chess/puzzles?theme=fork');
    expect(await screen.findByText(/White to move: win material/)).toBeInTheDocument();
    const card = screen.getByRole('region', { name: 'Themes' });
    expect(within(card).getByRole('button', { name: /^Fork · / })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await userEvent.click(within(card).getByRole('button', { name: 'All themes' }));
    // all themes again: the unsolved puzzle nearest the rating is offered (and the button for the
    // weakest theme appears)
    const weakest = within(card).getByRole('button', { name: /^Practise / });
    await userEvent.click(weakest);
    expect(within(card).getByText(/^Showing .* puzzles only\.$/)).toBeInTheDocument();
  });

  it('a link with a theme that does not exist is ignored', async () => {
    await solveAllExcept('m1-back-rank-rook');
    renderAt('/practice/chess/puzzles?theme=nonsense');
    expect(await screen.findByText(/White to move: find mate in 1/)).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Themes' })).getByRole('button', {
        name: 'All themes',
      }),
    ).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('play from an opening', () => {
  it('starts a coach game from the position after the line and keeps the line out of the way', async () => {
    const opening = OPENINGS[0];
    if (!opening) throw new Error('no opening');
    const line = openingUci(opening);
    renderAt('/practice/chess/openings/italian');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Play this line against the engine from here' }),
    );

    expect(await screen.findByRole('heading', { name: 'Play this line' })).toBeInTheDocument();
    expect(screen.getByText('You play White.')).toBeInTheDocument();
    expect(screen.queryByRole('radiogroup', { name: 'Your colour' })).not.toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Coach mode' })).toBeChecked(); // on by default
    await userEvent.click(screen.getByRole('button', { name: 'Start game' }));

    await screen.findByText('Your move');
    expect(screen.getByText('Coach')).toBeInTheDocument();
    expect(movesText()).toContain('10. Nbd2 Be6');
    expect(engine.findMove).not.toHaveBeenCalled(); // White to move after the line: the learner
    expect(engine.analyse).not.toHaveBeenCalled(); // the book move was not graded
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
    await waitFor(async () => expect((await loadGameDraft(getDb()))?.book).toBe(line.length));

    script('a8b8');
    await move('a2', 'a3');
    await waitFor(() => expect(movesText()).toMatch(/Be6\s*11\. a3 Rb8/));
    expect(engine.analyse).toHaveBeenCalledTimes(1);
    expect(engine.analyse.mock.calls[0]?.[1]).toBe('a2a3');
    expect(engine.analyse.mock.calls[0]?.[2]).toHaveLength(line.length); // history = the line

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    await waitFor(() => expect(movesText()).not.toContain('a3'));
    expect(movesText()).toContain('10. Nbd2 Be6'); // never into the book
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
    const draft = await loadGameDraft(getDb());
    expect(draft?.moves).toEqual(line);
    expect(draft?.book).toBe(line.length);
  });

  it('a game started this way resumes with the same line', async () => {
    renderAt('/practice/chess/openings/ruy-lopez');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Play this line against the engine from here' }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'Start game' }));
    await screen.findByText('Your move');
    cleanup();
    renderAt('/practice/chess/play');
    await userEvent.click(await screen.findByRole('button', { name: 'Resume game' }));
    await screen.findByText('Your move');
    expect(screen.getByText('Coach')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
  });

  it('a plain visit to Play is unchanged, and a link can switch the coach on', async () => {
    renderAt('/practice/chess/play');
    expect(await screen.findByRole('heading', { name: 'New game' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Coach mode' })).not.toBeChecked();
    cleanup();
    renderAt({ pathname: '/practice/chess/play', state: { coach: true } });
    expect(await screen.findByRole('checkbox', { name: 'Coach mode' })).toBeChecked();
    expect(screen.getByRole('radiogroup', { name: 'Your colour' })).toBeInTheDocument();
  });

  it('a coach game as Black lets the engine open instead of waiting for a check that never comes', async () => {
    script('e2e4');
    renderAt('/practice/chess/play');
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Coach mode' }));
    await userEvent.click(screen.getByRole('radio', { name: 'Black' }));
    await userEvent.click(screen.getByRole('button', { name: 'Start game' }));
    await waitFor(() => expect(movesText()).toMatch(/1\. e4/));
    expect(engine.findMove).toHaveBeenCalledTimes(1);
    expect(engine.analyse).not.toHaveBeenCalled();
  });
});

describe("today's practice", () => {
  it('suggests the first position to a beginner and links to it', async () => {
    renderAt('/practice/chess');
    const card = await screen.findByRole('region', { name: 'Today’s practice' });
    expect(within(card).getByText('Mate with two rooks')).toBeInTheDocument();
    expect(
      within(card).getByText(
        'A good place to start: it teaches one skill and takes a few minutes.',
      ),
    ).toBeInTheDocument();
    expect(within(card).getByRole('link', { name: 'Start' })).toHaveAttribute(
      'href',
      '/practice/chess/positions/two-rooks',
    );
    expect(screen.getByRole('link', { name: /Practice positions/ })).toHaveAttribute(
      'href',
      '/practice/chess/positions',
    );
  });

  it('moves on to the next kind of practice as the learner works', async () => {
    await recordPositionRun(getDb(), 'two-rooks', 4, Date.now());
    renderAt('/practice/chess');
    const card = await screen.findByRole('region', { name: 'Today’s practice' });
    expect(await within(card).findByText('Italian Game (Giuoco Pianissimo)')).toBeInTheDocument();
    expect(within(card).getByRole('link', { name: 'Start' })).toHaveAttribute(
      'href',
      '/practice/chess/openings/italian',
    );
    cleanup();

    await recordOpeningRun(getDb(), 'italian', 0, Date.now());
    renderAt('/practice/chess');
    const next = await screen.findByRole('region', { name: 'Today’s practice' });
    await waitFor(() =>
      expect(within(next).getByRole('link', { name: 'Start' }).getAttribute('href')).toMatch(
        /^\/practice\/chess\/puzzles\?theme=/,
      ),
    );
    expect(within(next).getByText('Your weakest theme right now.')).toBeInTheDocument();
  });

  it('suggests a game with the coach when it is the thing not done for longest', async () => {
    const now = Date.now();
    await recordPositionRun(getDb(), 'two-rooks', 4, now);
    await recordOpeningRun(getDb(), 'italian', 0, now);
    await getDb().puzzleProgress.put({
      puzzleId: PUZZLES[0]?.id ?? 'x',
      game: 'chess',
      solved: 1,
      attempts: 1,
      lastAttemptAt: now,
      solvedAt: now,
    });
    renderAt('/practice/chess');
    const card = await screen.findByRole('region', { name: 'Today’s practice' });
    await within(card).findByText('Play a game with the coach');
    const link = within(card).getByRole('link', { name: 'Start' });
    expect(link).toHaveAttribute('href', '/practice/chess/play');
    await userEvent.click(link);
    expect(await screen.findByRole('checkbox', { name: 'Coach mode' })).toBeChecked();
  });

  it('is in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/chess');
    const card = await screen.findByRole('region', { name: 'Luyện tập hôm nay' });
    expect(within(card).getByText('Chiếu hết bằng hai xe')).toBeInTheDocument();
    expect(within(card).getByRole('link', { name: 'Bắt đầu' })).toBeInTheDocument();
  });
});
