import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Dexie from 'dexie';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bootDatabase, closeActiveDb, getDb } from '@/db/boot';
import { memoryMarkerStore } from '@/db/testing';
import { setLanguagePreference } from '@/i18n/core';
import { loadDraft, saveDraft } from '../data/caroRepository';
import { cellIndex } from '../domain/board';
import type { CaroDraft } from '../domain/play';
import { CaroModule } from './CaroModule';
import { cellName } from './labels';

const DB = 'caro-assist-ui-test';
const i = (r: number, c: number) => cellIndex(15, r, c);

beforeEach(async () => {
  window.localStorage.clear();
  const outcome = await bootDatabase({
    name: DB,
    snapshotName: `${DB}-snap`,
    markerStore: memoryMarkerStore(),
  });
  if (outcome.status !== 'ready') throw new Error('test database failed to boot');
});

afterEach(async () => {
  vi.restoreAllMocks();
  cleanup();
  setLanguagePreference('en');
  closeActiveDb();
  await Dexie.delete(DB);
  await Dexie.delete(`${DB}-snap`);
});

function renderModule(path: string) {
  const router = createMemoryRouter(
    [
      { path: '/practice', element: <p>Practice hub</p> },
      { path: '/practice/caro/*', element: <CaroModule /> },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

const draft = (over: Partial<CaroDraft> = {}): CaroDraft => ({
  id: 'assist-game',
  size: 15,
  rule: 'freestyle',
  obstacles: [],
  level: 'hard',
  humanStone: 1,
  startedAt: Date.now() - 5 * 60_000,
  moves: [],
  undos: 0,
  ...over,
});

/** The person has four on row 7 and the move (five at E8); the computer has four on row 8 too. */
const FOURS = [0, 1, 2, 3].flatMap((c) => [i(7, c), i(8, c)]);
const WIN_CELL = cellName(15, i(7, 4));

describe('Show threats', () => {
  it('outlines the cells, says how many, is remembered, and does not flag the game', async () => {
    await saveDraft(getDb(), draft({ moves: FOURS }), Date.now());
    renderModule('/practice/caro/play');
    await screen.findByRole('grid');
    expect(screen.queryByText(/^Threats:/)).not.toBeInTheDocument();

    const toggle = screen.getByRole('button', { name: 'Show threats' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Threats: 1 for you, 1 for the opponent.')).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: new RegExp(`^${WIN_CELL}, empty, you would make five here`),
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: new RegExp(`^${cellName(15, i(8, 4))}, empty, the opponent would make five here`),
      }),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem('caro-show-threats')).toBe('1');
    expect((await loadDraft(getDb()))?.assisted).toBeUndefined();
    expect(screen.queryByText(/not count in your win rate/)).not.toBeInTheDocument();

    // remembered on the next visit
    cleanup();
    renderModule('/practice/caro/play');
    await screen.findByRole('grid');
    expect(screen.getByRole('button', { name: 'Show threats' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('is in Vietnamese too', async () => {
    setLanguagePreference('vi');
    await saveDraft(getDb(), draft({ moves: FOURS }), Date.now());
    renderModule('/practice/caro/play');
    await screen.findByRole('grid');
    await userEvent.click(screen.getByRole('button', { name: 'Hiện đe dọa' }));
    expect(screen.getByText('Đe dọa: 1 của bạn, 1 của đối thủ.')).toBeInTheDocument();
  });
});

describe('Hint', () => {
  it('explains the move, flags the game, and the flagged game is not counted in the record', async () => {
    await saveDraft(getDb(), draft({ moves: FOURS }), Date.now());
    renderModule('/practice/caro/play');
    await screen.findByRole('grid');

    await userEvent.click(screen.getByRole('button', { name: 'Hint' }));
    await waitFor(() =>
      expect(
        screen.getByText(`Hint: ${WIN_CELL}. This makes five in a row, so you win.`),
      ).toBeInTheDocument(),
    );
    expect(
      screen.getByText(/You used a hint, so this game will not count in your win rate\./),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: new RegExp(`^${WIN_CELL}, empty, suggested move`) }),
    ).toBeInTheDocument();
    // flagged in the saved game at once
    expect((await loadDraft(getDb()))?.assisted).toBe(true);

    // finish the game: still recorded as a normal game (session and XP), flagged in the details
    await userEvent.click(screen.getByRole('button', { name: new RegExp(`^${WIN_CELL}, `) }));
    expect(await screen.findByRole('heading', { name: 'You won' })).toBeInTheDocument();
    const saved = await screen.findByRole('dialog', { name: 'Session saved' });
    await userEvent.click(within(saved).getByRole('button', { name: 'Done' }));
    const db = getDb();
    expect(await db.gameRecords.get('assist-game')).toMatchObject({
      result: 'win',
      details: { assisted: true },
    });
    expect(await db.sessions.count()).toBe(1);

    await userEvent.click(screen.getByRole('button', { name: 'New game' }));
    expect(await screen.findByText('Hint used')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Games where you used Hint are kept in the list but not counted in your record.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('No games yet')).toBeInTheDocument(); // the tally is still empty
  });

  it('a game without Hint is flagged by nothing and counts', async () => {
    await saveDraft(getDb(), draft({ moves: FOURS }), Date.now());
    renderModule('/practice/caro/play');
    await screen.findByRole('grid');
    await userEvent.click(screen.getByRole('button', { name: new RegExp(`^${WIN_CELL}, `) }));
    await screen.findByRole('heading', { name: 'You won' });
    expect(await getDb().gameRecords.get('assist-game')).toMatchObject({
      details: expect.not.objectContaining({ assisted: true }) as unknown,
    });
  });
});

describe("Today's practice and the Tactics entry on the home", () => {
  it('suggests the first handbook chapter to a new player, and links to the trainer', async () => {
    const router = renderModule('/practice/caro');
    const card = await screen.findByRole('region', { name: "Today's practice" });
    expect(card).toHaveTextContent('Read: The goal and the basics');
    await userEvent.click(within(card).getByRole('button', { name: 'Open the handbook' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/practice/caro/handbook'));
  });

  it('moves on to the easy tactics once the first chapter was opened', async () => {
    window.localStorage.setItem(
      'sf-caro-handbook',
      JSON.stringify({ lastChapter: 'basics', solved: [], opened: ['basics'] }),
    );
    const router = renderModule('/practice/caro');
    const card = await screen.findByRole('region', { name: "Today's practice" });
    expect(card).toHaveTextContent('Tactics: Easy');
    await userEvent.click(within(card).getByRole('button', { name: 'Practise tactics' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/practice/caro/tactics'));
    expect(await screen.findByRole('heading', { level: 1, name: 'Tactics' })).toBeInTheDocument();
  });

  it('has a Tactics trainer row in Learn', async () => {
    const router = renderModule('/practice/caro');
    await userEvent.click(await screen.findByRole('button', { name: /^Tactics trainer/ }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/practice/caro/tactics'));
  });
});
