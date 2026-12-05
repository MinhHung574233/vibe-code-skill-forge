import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { getDb } from '@/db/boot';
import { setLanguagePreference } from '@/i18n/core';
import { setupAppDatabase } from '@/test/appHarness';
import { RECALL_KEY } from './recallStore';
import { TrainRoutes } from './TrainRoutes';

setupAppDatabase('rubik-train-ui-test');

beforeEach(() => localStorage.removeItem(RECALL_KEY));
afterEach(() => {
  setLanguagePreference('en');
  localStorage.removeItem(RECALL_KEY);
});

function renderTrain(path: string) {
  render(
    <MemoryRouter initialEntries={[`/practice/rubik/train${path}`]}>
      <Routes>
        <Route path="/practice/rubik/train/*" element={<TrainRoutes />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('drills hub', () => {
  it('links to every drill and the roadmap, with no timer button anywhere', async () => {
    renderTrain('');
    for (const name of [
      /Road to fast solving/,
      /Recognition quiz/,
      /Recall flashcards/,
      /Last-layer trainer/,
      /Case of the day/,
      /Cross trainer/,
    ]) {
      expect(await screen.findByRole('link', { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole('button', { name: /start|stop/i })).toBeNull();
  });
});

describe('recognition quiz', () => {
  it('shows four options, gives feedback, and moves on', async () => {
    renderTrain('/recognise');
    const group = await screen.findByRole('group', { name: 'Answers' });
    const options = within(group).getAllByRole('button');
    expect(options).toHaveLength(4);
    expect(screen.getByRole('img', { name: /Last-layer case/ })).toBeInTheDocument();

    await userEvent.click(options[0] as HTMLElement);
    // Feedback is text (never colour alone) and one option is marked as the right one.
    expect(await screen.findByText(/Correct!|Not quite\./)).toBeInTheDocument();
    expect(screen.getByText('Correct answer')).toBeInTheDocument();
    expect(screen.getByText(/1 of 1 right this round|0 of 1 right this round/)).toBeInTheDocument();
    for (const option of within(group).getAllByRole('button')) expect(option).toBeDisabled();

    await userEvent.click(screen.getByRole('button', { name: 'Next question' }));
    await waitFor(() => {
      for (const option of within(screen.getByRole('group', { name: 'Answers' })).getAllByRole(
        'button',
      )) {
        expect(option).toBeEnabled();
      }
    });
    expect(screen.queryByText(/Correct!|Not quite\./)).toBeNull();
  });

  it('records nothing in the database (no training session for time)', async () => {
    renderTrain('/recognise');
    const group = await screen.findByRole('group', { name: 'Answers' });
    await userEvent.click(within(group).getAllByRole('button')[0] as HTMLElement);
    expect(await getDb().sessions.count()).toBe(0);
  });
});

describe('recall flashcards', () => {
  it('starts with new 2-look cases, reveals the algorithm, grades, and stores the schedule', async () => {
    renderTrain('/recall');
    expect(await screen.findByText('0 due, 5 new')).toBeInTheDocument();
    expect(await screen.findByText('Card 1 of 5')).toBeInTheDocument();
    expect(screen.getByText('New case')).toBeInTheDocument();
    // The algorithm is hidden until asked for.
    expect(screen.queryByRole('group', { name: /Moves for/ })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Show the algorithm' }));
    expect(await screen.findByRole('group', { name: /Moves for/ })).toBeInTheDocument();
    for (const grade of ['Again', 'Hard', 'Good', 'Easy']) {
      expect(screen.getByRole('button', { name: new RegExp(`^${grade}`) })).toBeInTheDocument();
    }
    await userEvent.click(screen.getByRole('button', { name: /^Good/ }));

    expect(await screen.findByText('Card 2 of 5')).toBeInTheDocument();
    const stored = JSON.parse(localStorage.getItem(RECALL_KEY) ?? '{}') as Record<
      string,
      { state: string; intervalDays: number }
    >;
    expect(Object.keys(stored)).toHaveLength(1);
    expect(Object.values(stored)[0]).toMatchObject({ state: 'review', intervalDays: 1 });
  });

  it('puts a forgotten case back at the end of the round', async () => {
    renderTrain('/recall');
    await screen.findByText('Card 1 of 5');
    await userEvent.click(screen.getByRole('button', { name: 'Show the algorithm' }));
    await userEvent.click(screen.getByRole('button', { name: /^Again/ }));
    expect(await screen.findByText('Card 2 of 6')).toBeInTheDocument();
  });

  it('says when nothing is due', async () => {
    const now = Date.now();
    const card = {
      state: 'review',
      ease: 2.5,
      intervalDays: 6,
      repetitions: 2,
      lapses: 0,
      dueAt: now + 3 * 86_400_000,
    };
    localStorage.setItem(
      RECALL_KEY,
      JSON.stringify(
        Object.fromEntries(
          [
            'oll-line',
            'oll-l-shape',
            'oll-dot',
            'oll-sune',
            'oll-antisune',
            'oll-h',
            'oll-pi',
            'oll-u',
            'oll-t',
            'oll-l',
            'pll-aa',
            'pll-ab',
            'pll-e',
            'pll-ua',
            'pll-ub',
            'pll-h',
            'pll-z',
          ].map((id) => [id, card]),
        ),
      ),
    );
    renderTrain('/recall');
    expect(await screen.findByText('Nothing is due right now.')).toBeInTheDocument();
    expect(screen.getByText(/Next review in 3 days/)).toBeInTheDocument();
  });
});

describe('last-layer trainer', () => {
  it('shows the picture and setup moves, hides the solution until asked, and goes to the next case', async () => {
    renderTrain('/last-layer');
    expect(await screen.findByRole('group', { name: 'Setup moves' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Last-layer case/ })).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Solution moves' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Show the solution' }));
    expect(await screen.findByRole('group', { name: 'Solution moves' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Next case' }));
    expect(await screen.findByText('Case 2 this round')).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Solution moves' })).toBeNull();
  });
});

describe('cross trainer', () => {
  it('gives a scramble and a target, reveals the shortest solution, and counts a result', async () => {
    renderTrain('/cross');
    expect(await screen.findByRole('group', { name: 'Scramble moves' })).toBeInTheDocument();
    expect(screen.getByText('Target: 8 moves or fewer')).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Shortest cross solution' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Show the shortest solution' }));
    expect(await screen.findByText(/Shortest solution: \d moves/)).toBeInTheDocument();
    const solution = screen.getByRole('group', { name: 'Shortest cross solution' });
    expect(within(solution).getAllByRole('button').length).toBeGreaterThan(0);
    expect(within(solution).getAllByRole('button').length).toBeLessThanOrEqual(8);

    await userEvent.click(screen.getByRole('button', { name: /I did it in 8 or fewer/ }));
    expect(await screen.findByText('1 of 1 within the target this round')).toBeInTheDocument();
    // A fresh puzzle: the solution is hidden again.
    expect(screen.queryByRole('group', { name: 'Shortest cross solution' })).toBeNull();
  });

  it('the challenge target is the shortest solution plus one (at most 8)', async () => {
    renderTrain('/cross');
    await userEvent.click(await screen.findByRole('radio', { name: 'Shortest + 1' }));
    const target = await screen.findByText(/Target: \d moves or fewer/);
    const n = Number(/\d/.exec(target.textContent ?? '')?.[0]);
    await userEvent.click(screen.getByRole('button', { name: 'Show the shortest solution' }));
    const shortest = Number(
      /(\d) moves/.exec((await screen.findByText(/Shortest solution/)).textContent ?? '')?.[1],
    );
    expect(n).toBe(Math.min(8, shortest + 1));
  });
});

describe('case of the day', () => {
  it('shows one case with its setup and solution', async () => {
    renderTrain('/today');
    expect(await screen.findByRole('group', { name: 'Setup moves' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Solution moves' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Last-layer case/ })).toBeInTheDocument();
  });
});

describe('roadmap', () => {
  it('starts at "Just starting" with three steps and the daily routine', async () => {
    renderTrain('/roadmap');
    expect(await screen.findByText('Just starting')).toBeInTheDocument();
    const steps = screen.getByRole('heading', { name: 'Your next 3 steps' })
      .parentElement as HTMLElement;
    expect(within(steps).getAllByRole('link')).toHaveLength(3);
    expect(screen.getByText(/A daily routine, about \d+ minutes/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(8);
  });

  it('places you from your solves and shows what is next', async () => {
    const now = Date.now();
    await getDb().rubikSolves.bulkAdd(
      Array.from({ length: 12 }, (_, i) => ({
        id: `s${i}`,
        timeMs: 45_000,
        penalty: 'none' as const,
        scramble: 'R U',
        createdAt: now - (12 - i) * 1000,
        localDate: '2026-05-01',
      })),
    );
    renderTrain('/roadmap');
    expect(await screen.findByText(/Stage 4: Cross and F2L, under 1 minute/)).toBeInTheDocument();
    expect(
      screen.getByText(/Next: stage 5, 2-look OLL and PLL, under 40 seconds/),
    ).toBeInTheDocument();
    expect(screen.getByText(/About 5\.00 seconds to go for stage 5\./)).toBeInTheDocument();
    expect(screen.getByText(/12 finished solves · Ao12 45\.00/)).toBeInTheDocument();
    // The current stage is marked in the ladder for assistive tech.
    const current = document.querySelector('[aria-current="step"]');
    expect(current?.textContent).toContain('Cross and F2L, under 1 minute');
    cleanup();
  });

  it('is available in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderTrain('/roadmap');
    expect(await screen.findByText('Mới bắt đầu')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '3 bước tiếp theo của bạn' })).toBeInTheDocument();
  });

  it('the Vietnamese drill screens render translated text', async () => {
    setLanguagePreference('vi');
    renderTrain('/recognise');
    expect(await screen.findByText('Công thức nào giải trường hợp này?')).toBeInTheDocument();
    cleanup();
    renderTrain('/cross');
    expect(await screen.findByText(/Mục tiêu: tối đa 8 bước/)).toBeInTheDocument();
  });
});
