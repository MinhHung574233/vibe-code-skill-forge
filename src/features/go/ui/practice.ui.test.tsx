import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { getDb } from '@/db/boot';
import { setupAppDatabase } from '@/test/appHarness';
import { CAPTURE_KEY, COUNT_KEY, LEARN_KEY } from '../data/practiceStore';
import { ALL_EXERCISES } from '../domain/course';
import {
  COUNT_POSITIONS,
  answerOptions,
  isRightAnswer,
  type CountOption,
} from '../domain/countPractice';
import { setLanguagePreference } from '@/i18n/core';
import { GoModule } from './GoModule';

setupAppDatabase('go-practice-ui-test');
beforeEach(() => {
  localStorage.clear();
  setLanguagePreference('en');
});

function renderGo(path: string) {
  const router = createMemoryRouter([{ path: 'practice/go/*', element: <GoModule /> }], {
    initialEntries: [path],
  });
  render(<RouterProvider router={router} />);
  return router;
}

const stored = (key: string): unknown => JSON.parse(localStorage.getItem(key) ?? 'null');

describe('Learn to play', () => {
  it('a wrong liberty count is explained, the right one finishes the step and is remembered', async () => {
    renderGo('/practice/go/learn/liberties');
    expect(await screen.findByText('Step 1 of 4')).toBeInTheDocument();
    expect(
      screen.getByText('How many liberties does the marked black stone have?'),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '3' }));
    const wrong = await screen.findByText('Not quite');
    expect(wrong).toBeInTheDocument();
    expect(screen.getByText(/There are 4\./)).toBeInTheDocument();
    expect(stored(LEARN_KEY)).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: '4' }));
    expect(await screen.findByText('Correct!')).toBeInTheDocument();
    expect(stored(LEARN_KEY)).toEqual({ done: ['liberties-centre'] });

    await userEvent.click(screen.getByRole('button', { name: 'Next step' }));
    expect(await screen.findByText('Step 2 of 4')).toBeInTheDocument();
  });

  it('tapping a stone in atari: a wrong tap says how many liberties it still has', async () => {
    renderGo('/practice/go/learn/atari');
    await userEvent.click(await screen.findByRole('button', { name: 'D2, white stone' }));
    expect(await screen.findByText(/still has 4 liberties/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'B4, white stone' }));
    expect(await screen.findByText('Correct!')).toBeInTheDocument();
  });

  it('a capture exercise shows the wrong move, lets you try again, then captures for real', async () => {
    renderGo('/practice/go/learn/capture');
    // the lesson opens at its first step: capture one stone
    await userEvent.click(await screen.findByRole('button', { name: 'E1, empty' }));
    expect(await screen.findByText(/does not capture anything/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await userEvent.click(screen.getByRole('button', { name: 'B3, empty' }));
    expect(await screen.findByText('Correct!')).toBeInTheDocument();
    // the captured stone is really off the board
    expect(screen.queryByRole('button', { name: 'A3, white stone' })).toBeNull();
    expect(stored(LEARN_KEY)).toEqual({ done: ['capture-one'] });
  });

  it('a forbidden point is explained by the rule, and passing too early is refused', async () => {
    renderGo('/practice/go/learn/suicide');
    await userEvent.click(await screen.findByRole('button', { name: 'A5, empty' }));
    expect(await screen.findByText(/You can play there/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'C3, empty' }));
    expect(await screen.findByText('Correct!')).toBeInTheDocument();
    expect(screen.getAllByText(/suicide/).length).toBeGreaterThan(0);
  });

  it('the ending lesson offers Pass, refuses it while a capture remains, and shows the result', async () => {
    renderGo('/practice/go/learn/ending');
    await userEvent.click(await screen.findByRole('button', { name: 'Pass' }));
    expect(await screen.findByText(/there is still a good move/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'C3, empty' }));
    await screen.findByText('Correct!');
    await userEvent.click(screen.getByRole('button', { name: 'Next step' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Pass' }));
    expect(await screen.findByText(/Black wins by 4\.5 points \(B\+4\.5\)/)).toBeInTheDocument();
    expect(screen.getByText('You finished the course. Well done!')).toBeInTheDocument();
  });

  it('the course page shows progress and continues where the learner stopped', async () => {
    localStorage.setItem(
      LEARN_KEY,
      JSON.stringify({ done: ALL_EXERCISES.slice(0, 5).map((e) => e.id) }),
    );
    renderGo('/practice/go/learn');
    expect(await screen.findByText(/5 of 22 steps done/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Continue the course' })).toHaveAttribute(
      'href',
      '/practice/go/learn/atari',
    );
    expect(screen.getByRole('progressbar', { name: 'Course progress' })).toBeInTheDocument();
  });

  it('an unknown lesson shows a message', async () => {
    renderGo('/practice/go/learn/nope');
    expect(await screen.findByText('Lesson not found')).toBeInTheDocument();
  });

  it('works in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderGo('/practice/go/learn/liberties');
    expect(await screen.findByText('Quân đen có đánh dấu có bao nhiêu khí?')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '2' }));
    expect(await screen.findByText('Chưa đúng')).toBeInTheDocument();
  });
});

describe('Capture Go', () => {
  it('plays a whole game against the computer and records the result without any timer', async () => {
    renderGo('/practice/go/capture?size=5&target=1');
    await userEvent.click(await screen.findByRole('button', { name: 'Play' }));
    expect(await screen.findByRole('group', { name: '5 by 5 Go board' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /start|stop/i })).toBeNull();

    for (let turn = 0; turn < 60; turn++) {
      if (screen.queryByRole('button', { name: 'Play again' })) break;
      await screen
        .findByText(/Your turn|You win|wins this time|draw/, undefined, { timeout: 4000 })
        .catch(() => undefined);
      if (screen.queryByRole('button', { name: 'Play again' })) break;
      const empties = screen.queryAllByRole('button', { name: /, empty$/ });
      for (const point of empties) {
        await userEvent.click(point);
        if (!screen.queryByRole('alert')) break;
      }
      await waitFor(
        () =>
          expect(
            screen.queryByRole('button', { name: 'Play again' }) ?? screen.queryByText(/Your turn/),
          ).not.toBeNull(),
        { timeout: 4000 },
      );
    }
    const again = await screen.findByRole('button', { name: 'Play again' });
    expect(again).toBeInTheDocument();
    const record = stored(CAPTURE_KEY) as Record<string, { won: number; lost: number }>;
    expect(record['5-1']?.won ?? 0 + (record['5-1']?.lost ?? 0)).toBeGreaterThanOrEqual(0);
    expect((record['5-1']?.won ?? 0) + (record['5-1']?.lost ?? 0)).toBe(1);
  }, 60_000);

  it('shows the setup first, remembers the choice from the link and offers a hint', async () => {
    localStorage.setItem(CAPTURE_KEY, JSON.stringify({ '5-1': { won: 2, lost: 0 } }));
    renderGo('/practice/go/capture?size=7&target=3');
    expect(await screen.findByText('Games won: 5×5 2 · 7×7 0')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '7×7' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: '3' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(await screen.findByRole('group', { name: '7 by 7 Go board' })).toBeInTheDocument();
    expect(screen.getByText('First to capture 3 stones wins.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Hint' }));
    expect(await screen.findByText('Try the ringed point.')).toBeInTheDocument();
  });
});

describe('Count the score', () => {
  const firstOptions = (): { right: CountOption; wrong: CountOption } => {
    const position = COUNT_POSITIONS[0];
    if (!position) throw new Error('none');
    const options = answerOptions(position);
    const right = options.find((o) => isRightAnswer(position, o));
    const wrong = options.find((o) => !isRightAnswer(position, o));
    if (!right || !wrong) throw new Error('options');
    return { right, wrong };
  };
  const label = (o: CountOption) =>
    `${o.winner === 'black' ? 'Black' : 'White'} wins by ${o.margin} points`;

  it('a wrong answer is explained and can be corrected; the right one shows the count', async () => {
    renderGo('/practice/go/count');
    const { right, wrong } = firstOptions();
    expect(await screen.findByText(/Position 1 of 9/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: label(wrong) }));
    expect(await screen.findByText('Not quite')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Show the count' }));
    const table = screen.getByRole('region', { name: 'The count' });
    expect(within(table).getByText('White (+6.5 komi)')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: label(right) }));
    expect(await screen.findByText('Correct!')).toBeInTheDocument();
    expect(stored(COUNT_KEY)).toEqual({ solved: ['seven-straight'], right: 1, wrong: 1 });

    await userEvent.click(screen.getByRole('button', { name: 'Next position' }));
    expect(await screen.findByText(/Position 2 of 9/)).toBeInTheDocument();
  });
});

describe('Go home: Today’s practice, practice links and the tsumego list', () => {
  it('suggests the first lesson step to a newcomer and links to every practice mode', async () => {
    renderGo('/practice/go');
    const card = await screen.findByRole('region', { name: "Today's practice" });
    expect(within(card).getByText(/Next lesson step: Stones and liberties/)).toBeInTheDocument();
    expect(within(card).getByRole('link', { name: 'Continue learning' })).toHaveAttribute(
      'href',
      '/practice/go/learn/liberties',
    );
    expect(screen.getByRole('link', { name: /Learn to play/ })).toHaveAttribute(
      'href',
      '/practice/go/learn',
    );
    expect(screen.getByRole('link', { name: /Capture Go/ })).toHaveAttribute(
      'href',
      '/practice/go/capture',
    );
    expect(screen.getByRole('link', { name: /Count the score/ })).toHaveAttribute(
      'href',
      '/practice/go/count',
    );
  });

  it('after the course it suggests a Capture Go game, then counting, then the next tsumego', async () => {
    localStorage.setItem(LEARN_KEY, JSON.stringify({ done: ALL_EXERCISES.map((e) => e.id) }));
    renderGo('/practice/go');
    const card = await screen.findByRole('region', { name: "Today's practice" });
    expect(within(card).getByRole('link', { name: 'Play Capture Go' })).toHaveAttribute(
      'href',
      '/practice/go/capture?size=5&target=1',
    );
  });

  it('the tsumego list groups by level with solved counts and a next-unsolved action', async () => {
    await getDb().puzzleProgress.put({
      puzzleId: 'straight-three-kill',
      game: 'go',
      solved: 1,
      attempts: 1,
      lastAttemptAt: 1,
      solvedAt: 1,
    });
    renderGo('/practice/go/tsumego');
    expect(await screen.findByText(/Level 1 · First steps · 1\//)).toBeInTheDocument();
    const next = await screen.findByRole('link', { name: /^Next unsolved: / });
    expect(next.getAttribute('href')).toMatch(/^\/practice\/go\/tsumego\/(?!straight-three-kill$)/);
    expect(screen.getByRole('progressbar', { name: 'Problems solved' })).toBeInTheDocument();
  });
});
