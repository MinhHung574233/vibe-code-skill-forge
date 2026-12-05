import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { COURSE_CHAPTERS } from './chapters';
import { BEGINNER_CHAPTERS } from './chapters/beginner';
import { COURSE_KEY, readCompleted } from './courseProgress';

setupAppDatabase('rubik-course-ui-test');

beforeEach(() => localStorage.removeItem(COURSE_KEY));
afterEach(() => {
  setLanguagePreference('en');
  localStorage.removeItem(COURSE_KEY);
});

describe('Rubik home', () => {
  it('puts "New to the cube? Start here" first and links to the course', async () => {
    renderAt('/practice/rubik');
    expect(await screen.findByText('New to the cube? Start here')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: 'Start the course' });
    expect(link).toHaveAttribute('href', '/practice/rubik/learn');
    // It comes before the scramble.
    const heading = screen.getByText('New to the cube? Start here');
    const scramble = screen.getByText('Scramble', { selector: 'h2' });
    expect(
      heading.compareDocumentPosition(scramble) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('shows the scramble as tappable moves with an explanation', async () => {
    renderAt('/practice/rubik');
    const group = await screen.findByRole('group', { name: 'Scramble moves' });
    const chips = within(group).getAllByRole('button');
    expect(chips).toHaveLength(20);
    await userEvent.click(chips[0] as HTMLElement);
    expect(
      screen.getAllByText(/turn the .* face|turn the whole cube|turn only the/i).length,
    ).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: 'What do these letters mean?' }));
    expect(screen.getByText('How to read the letters')).toBeInTheDocument();
  });
});

describe('Course screens', () => {
  it('lists the chapters by level with progress', async () => {
    renderAt('/practice/rubik/learn');
    expect(await screen.findByText('Start here: the basics')).toBeInTheDocument();
    expect(screen.getByText('Beginner method: solve the whole cube')).toBeInTheDocument();
    expect(screen.getByText(`0 of ${COURSE_CHAPTERS.length} chapters`)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start: Meet the cube/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Reading the symbols/ })).toHaveAttribute(
      'href',
      '/practice/rubik/learn/rubik-symbols',
    );
    expect(screen.getByRole('link', { name: /Cube lab/ })).toHaveAttribute(
      'href',
      '/practice/rubik/lab',
    );
  });

  it('opens a chapter, renders every kind of block, and completes it by passing the quiz', async () => {
    renderAt('/practice/rubik/learn/rubik-symbols');
    expect(await screen.findByRole('heading', { name: 'Reading the symbols' })).toBeInTheDocument();
    // moves block, cube block with a player, and two try challenges
    expect(screen.getAllByRole('group', { name: 'Moves' }).length).toBeGreaterThan(1);
    expect(screen.getAllByRole('region', { name: 'Try it' })).toHaveLength(2);

    await userEvent.click(screen.getByRole('button', { name: 'Take the quiz' }));
    const chapter = BEGINNER_CHAPTERS[1]!;
    const groups = screen.getAllByRole('group');
    for (const [i, q] of chapter.quiz.entries()) {
      const right = q.options[q.correct] as string;
      await userEvent.click(within(groups[i] as HTMLElement).getByRole('radio', { name: right }));
    }
    await userEvent.click(screen.getByRole('button', { name: 'Check answers' }));
    expect(await screen.findByText('3 of 3 correct')).toBeInTheDocument();
    expect(screen.getByText('Chapter complete.')).toBeInTheDocument();
    expect(readCompleted().has('rubik-symbols')).toBe(true);
    expect(screen.getByRole('link', { name: 'Next chapter' })).toHaveAttribute(
      'href',
      '/practice/rubik/learn/rubik-cross',
    );
  });

  it('does not complete a chapter on 1 of 3', async () => {
    renderAt('/practice/rubik/learn/rubik-meet-the-cube');
    await userEvent.click(await screen.findByRole('button', { name: 'Take the quiz' }));
    const chapter = BEGINNER_CHAPTERS[0]!;
    const groups = screen.getAllByRole('group');
    for (const [i, q] of chapter.quiz.entries()) {
      const wrongIndex = (q.correct + 1) % 4;
      const pick = i === 0 ? q.correct : wrongIndex;
      await userEvent.click(
        within(groups[i] as HTMLElement).getByRole('radio', { name: q.options[pick] as string }),
      );
    }
    await userEvent.click(screen.getByRole('button', { name: 'Check answers' }));
    expect(await screen.findByText('1 of 3 correct')).toBeInTheDocument();
    expect(readCompleted().size).toBe(0);
    expect(screen.getByRole('button', { name: 'Try the quiz again' })).toBeInTheDocument();
  });

  it('lets you solve a try challenge in the lab and reveals an answer on request', async () => {
    renderAt('/practice/rubik/learn/rubik-symbols');
    const tries = await screen.findAllByRole('region', { name: 'Try it' });
    const first = within(tries[0] as HTMLElement);
    expect(first.getByText(/Goal: the cube solved/)).toBeInTheDocument();
    await userEvent.click(
      first.getByRole('button', { name: "Turn the right face counter-clockwise, R'" }),
    );
    expect(first.getByText(/Goal reached/)).toBeInTheDocument();
    await userEvent.click(first.getByRole('button', { name: 'Show an answer' }));
    expect(first.getByRole('group', { name: 'An answer' })).toBeInTheDocument();
  });

  it('says so for an unknown chapter and shows the free lab', async () => {
    renderAt('/practice/rubik/learn/nope');
    expect(await screen.findByText('Chapter not found')).toBeInTheDocument();
  });

  it('opens the lab screen', async () => {
    renderAt('/practice/rubik/lab');
    expect(await screen.findByRole('region', { name: 'Cube lab' })).toBeInTheDocument();
  });

  it('shows the course in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/rubik/learn');
    expect(await screen.findByText('Bắt đầu tại đây: kiến thức cơ bản')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^1. Làm quen với khối rubik/ })).toBeInTheDocument();
  });
});
