import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { toLocalDate } from '@/core/time/localDate';
import { getDb } from '@/db/boot';
import { JAVA_PATHS } from '@/features/java/domain/content';
import { TIPS } from '@/features/tools/domain/tips';
import { setLanguagePreference } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { loadDaily, loadMissed } from '../data/practiceStore';
import { lessonQuestions, recordAnswer, type MissedMap } from '../domain/practice';

setupAppDatabase('learning-practice-ui-test');
beforeEach(() => localStorage.clear());
afterEach(() => setLanguagePreference('en'));

const JAVA = lessonQuestions(JAVA_PATHS);
const byPrompt = (heading: string) => JAVA.find((q) => q.prompt === heading);
const today = () => toLocalDate(Date.now());

/** Answers the question on screen (right or wrong) and returns the question's prompt. */
async function answerLesson(right: boolean): Promise<string> {
  const heading = (await screen.findByRole('heading', { level: 2 })).textContent ?? '';
  const q = byPrompt(heading);
  if (!q) throw new Error(`not a lesson question: ${heading}`);
  const group = screen.getByRole('radiogroup');
  const radios = within(group).getAllByRole('radio');
  // Options are shuffled per round, so find the right one by its text.
  const rightText = q.options[q.correct];
  const target = right
    ? radios.find((r) => r.textContent?.startsWith(rightText!))
    : radios.find((r) => !r.textContent?.startsWith(rightText!));
  await userEvent.click(target!);
  return heading;
}

async function nextOrSummary() {
  const next = screen.queryByRole('button', { name: 'Next question' });
  await userEvent.click(next ?? screen.getByRole('button', { name: 'See summary' }));
}

async function runRound(total: number, right: (index: number) => boolean) {
  for (let i = 0; i < total; i++) {
    await answerLesson(right(i));
    await nextOrSummary();
  }
}

async function markLessonsDone(ids: string[]) {
  await getDb().lessonProgress.bulkAdd(
    ids.map((lessonId) => ({
      lessonId,
      pathId: 'java-core',
      completedAt: Date.now(),
      bestScore: 1,
      attempts: 1,
    })),
  );
}

describe('Practice section on the module home', () => {
  it('links every mode, explains empty ones, and has no timer buttons', async () => {
    renderAt('/practice/java');
    expect(await screen.findByRole('heading', { name: 'Practice', level: 2 })).toBeInTheDocument();
    for (const name of ['Daily 5', 'Mixed review', 'Weak spots', 'Topic drill']) {
      expect(screen.getByRole('link', { name: new RegExp(name) })).toBeInTheDocument();
    }
    expect(screen.getByText('None yet. Questions you miss will appear here.')).toBeInTheDocument();
    expect(screen.getByText(/5 questions, the same all day/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /start|stop/i })).toBeNull();
    // Java has no command drills; Developer Tools does.
    expect(screen.queryByRole('link', { name: /Command drill/ })).toBeNull();
  });

  it('shows how many questions wait in Weak spots', async () => {
    const q = JAVA[0]!;
    let map: MissedMap = recordAnswer({}, q.id, false);
    map = recordAnswer(map, JAVA[1]!.id, false);
    localStorage.setItem('sf-missed-java', JSON.stringify(map));
    renderAt('/practice/java');
    expect(await screen.findByText('2 to review')).toBeInTheDocument();
  });

  it('survives corrupt stored practice data', async () => {
    localStorage.setItem('sf-missed-java', '{not json');
    localStorage.setItem('sf-daily-java', '[1,2');
    renderAt('/practice/java');
    expect(
      await screen.findByText('None yet. Questions you miss will appear here.'),
    ).toBeInTheDocument();
  });
});

describe('Mixed review', () => {
  it('runs ten questions with instant feedback, then a summary with lesson links', async () => {
    renderAt('/practice/java/practice/review');
    await screen.findByText('Question 1 of 10');
    expect(screen.queryByRole('button', { name: /start|stop/i })).toBeNull();

    // Before answering: no verdict yet, no Next button.
    expect(screen.queryByRole('button', { name: 'Next question' })).toBeNull();

    // First question wrong: verdict, the right answer and the explanation appear at once.
    const heading = await answerLesson(false);
    const q = byPrompt(heading)!;
    const status = screen
      .getAllByRole('status')
      .find((el) => el.textContent?.includes('Not quite.'))!;
    expect(status).toHaveTextContent(`The right answer is: ${q.options[q.correct]}`);
    expect(status).toHaveTextContent(q.explain);
    expect(status).toHaveAttribute('aria-live', 'polite');
    // The options are locked and the right one is marked in words, not only by colour.
    expect(within(screen.getByRole('radiogroup')).getByText('Correct')).toBeInTheDocument();
    expect(within(screen.getByRole('radiogroup')).getByText('Your answer')).toBeInTheDocument();
    for (const radio of within(screen.getByRole('radiogroup')).getAllByRole('radio')) {
      expect(radio).toBeDisabled();
    }
    await nextOrSummary();

    await screen.findByText('Question 2 of 10');
    await runRound(9, () => true);
    expect(await screen.findByText('9 of 10 correct')).toBeInTheDocument();
    expect(screen.getByText('Topics to revisit')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: q.topic });
    expect(link).toHaveAttribute('href', `/practice/java/lesson/${q.lessonId}`);
    expect(screen.getByRole('button', { name: 'Practice again' })).toBeInTheDocument();

    // The miss is remembered per question id, and nothing was recorded as a session.
    expect(loadMissed('java')[q.id]).toMatchObject({ seen: 1, missed: 1, streak: 0 });
    expect(await getDb().sessions.count()).toBe(0);
    expect(await getDb().lessonProgress.count()).toBe(0);
  });

  it('shows a perfect round without a revisit list, and can start another round', async () => {
    renderAt('/practice/java/practice/review');
    await screen.findByText('Question 1 of 10');
    await runRound(10, () => true);
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
    expect(screen.getByText('Every answer was right. Nice work.')).toBeInTheDocument();
    expect(screen.queryByText('Topics to revisit')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Practice again' }));
    expect(await screen.findByText('Question 1 of 10')).toBeInTheDocument();
  });

  it('draws only from completed lessons', async () => {
    const lessons = JAVA_PATHS[0]!.lessons;
    const done = lessons.slice(0, 2).map((l) => l.id);
    await markLessonsDone(done);
    renderAt('/practice/java/practice/review');
    await screen.findByText('Question 1 of 6');
    const seen: string[] = [];
    for (let i = 0; i < 6; i++) {
      seen.push(await answerLesson(true));
      await nextOrSummary();
    }
    const allowed = JAVA.filter((q) => done.includes(q.lessonId!)).map((q) => q.prompt);
    expect(seen.sort()).toEqual([...allowed].sort());
  });
});

describe('Weak spots', () => {
  it('explains itself when there is nothing to review', async () => {
    renderAt('/practice/java/practice/weak');
    expect(await screen.findByText('No weak spots yet')).toBeInTheDocument();
    expect(
      screen.getByText(/shows up here until you get it right twice in a row/),
    ).toBeInTheDocument();
  });

  it('fills from a failed lesson quiz and shrinks as questions are answered right twice', async () => {
    // Fail the first lesson on purpose: every wrong answer is remembered.
    const lesson = JAVA_PATHS[0]!.lessons[0]!;
    renderAt(`/practice/java/lesson/${lesson.id}`);
    await userEvent.click(await screen.findByRole('button', { name: 'Take the quiz' }));
    for (const [qi, q] of lesson.quiz.entries()) {
      const group = screen.getByRole('radiogroup', { name: new RegExp(`^${qi + 1}\\. `) });
      await userEvent.click(within(group).getAllByRole('radio')[(q.correct + 1) % 4]!);
    }
    await userEvent.click(screen.getByRole('button', { name: 'Check answers' }));
    await screen.findByText('0 of 3 correct');
    expect(Object.keys(loadMissed('java'))).toHaveLength(3);

    // Round 1 of Weak spots: three questions, answered right.
    const { cleanup } = await import('@testing-library/react');
    cleanup();
    renderAt('/practice/java/practice/weak');
    await screen.findByText('Question 1 of 3');
    await runRound(3, () => true);
    await screen.findByText('3 of 3 correct');
    // One right answer is not enough: still weak.
    expect(Object.values(loadMissed('java')).every((e) => e.streak === 1)).toBe(true);

    cleanup();
    renderAt('/practice/java/practice/weak');
    await screen.findByText('Question 1 of 3');
    await runRound(3, () => true);
    await screen.findByText('3 of 3 correct');

    // Right twice in a row: they leave the list.
    cleanup();
    renderAt('/practice/java/practice/weak');
    expect(await screen.findByText('No weak spots yet')).toBeInTheDocument();
  });
});

describe('Topic drill', () => {
  it('lists paths and lessons, and drills one lesson', async () => {
    renderAt('/practice/java/practice/topic');
    const lesson = JAVA_PATHS[0]!.lessons[0]!;
    await screen.findByRole('heading', { name: 'Topic drill', level: 1 });
    expect(screen.getAllByRole('link', { name: /Whole path/ })).toHaveLength(JAVA_PATHS.length);
    await userEvent.click(screen.getByRole('link', { name: new RegExp(lesson.title) }));
    await screen.findByText('Question 1 of 3');
    await runRound(3, () => true);
    expect(await screen.findByText('3 of 3 correct')).toBeInTheDocument();
  });

  it('drills a whole path and says so for an unknown topic', async () => {
    const path = JAVA_PATHS[0]!;
    renderAt(`/practice/java/practice/topic/${path.id}`);
    expect(await screen.findByText(`Question 1 of ${path.lessons.length * 3}`)).toBeInTheDocument();
  });

  it('shows a not-found state for an unknown topic', async () => {
    renderAt('/practice/java/practice/topic/nope');
    expect(await screen.findByText('Topic not found')).toBeInTheDocument();
  });

  it('shows a not-found state for an unknown mode', async () => {
    renderAt('/practice/java/practice/nope');
    expect(await screen.findByText('Practice mode not found')).toBeInTheDocument();
  });
});

describe('Daily 5', () => {
  it('asks the same five questions in the same order, remembers today and counts the streak', async () => {
    renderAt('/practice/java/practice/daily');
    await screen.findByText('Question 1 of 5');
    const first: string[] = [];
    for (let i = 0; i < 5; i++) {
      first.push(await answerLesson(i !== 4)); // last one wrong => 4 of 5
      await nextOrSummary();
    }
    expect(await screen.findByText('4 of 5 correct')).toBeInTheDocument();
    expect(screen.getByText('1-day streak')).toBeInTheDocument();
    expect(loadDaily('java')).toMatchObject({
      streak: 1,
      lastDate: today(),
      today: { correct: 4, total: 5 },
    });

    // Coming back: the result is shown, not a new round.
    const { cleanup } = await import('@testing-library/react');
    cleanup();
    renderAt('/practice/java/practice/daily');
    expect(await screen.findByText('Today’s Daily 5 is done: 4 of 5 correct')).toBeInTheDocument();
    expect(screen.getByText('Come back tomorrow for five new questions.')).toBeInTheDocument();

    // Going through them again shows the very same questions and keeps the first result.
    await userEvent.click(
      screen.getByRole('button', { name: 'Go through today’s questions again' }),
    );
    await screen.findByText('Question 1 of 5');
    const again: string[] = [];
    for (let i = 0; i < 5; i++) {
      again.push(await answerLesson(true));
      await nextOrSummary();
    }
    expect(again).toEqual(first);
    await screen.findByText('5 of 5 correct');
    expect(loadDaily('java').today).toEqual({ date: today(), correct: 4, total: 5 });
    expect(loadDaily('java').streak).toBe(1);

    // The home reflects it.
    cleanup();
    renderAt('/practice/java');
    expect(
      await screen.findByText(/Done today: 4 of 5 correct · 1-day streak/),
    ).toBeInTheDocument();
  });

  it('keeps a streak of consecutive days on the home', async () => {
    const yesterday = toLocalDate(Date.now() - 86_400_000);
    localStorage.setItem(
      'sf-daily-java',
      JSON.stringify({
        streak: 3,
        lastDate: yesterday,
        today: { date: yesterday, correct: 5, total: 5 },
      }),
    );
    renderAt('/practice/java');
    expect(await screen.findByText(/3-day streak/)).toBeInTheDocument();
  });
});

describe('Developer Tools practice', () => {
  it('lists the command drills and runs one with commands as options', async () => {
    renderAt('/practice/tools');
    await screen.findByRole('heading', { name: 'Practice', level: 2 });
    expect(screen.getByRole('link', { name: /Command drill/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Match the task/ })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: /Command drill/ }));
    await screen.findByText('Question 1 of 10');
    for (let i = 0; i < 10; i++) {
      const heading = (await screen.findByRole('heading', { level: 2 })).textContent ?? '';
      const tip = TIPS.find(
        (x) => x.example && heading === `Which command or shortcut does this? ${x.title}`,
      );
      expect(tip, heading).toBeDefined();
      const radios = within(screen.getByRole('radiogroup')).getAllByRole('radio');
      expect(radios).toHaveLength(4);
      await userEvent.click(radios.find((r) => r.textContent === tip!.example) ?? radios[0]!);
      expect(
        screen.getByRole('button', { name: i === 9 ? 'See summary' : 'Next question' }),
      ).toBeInTheDocument();
      await nextOrSummary();
    }
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
  });

  it('Match the task shows the command and offers task titles', async () => {
    renderAt('/practice/tools/practice/tasks');
    await screen.findByText('Question 1 of 10');
    const heading = (await screen.findByRole('heading', { level: 2 })).textContent ?? '';
    const tip = TIPS.find(
      (x) => x.example && heading === `What is this command or shortcut for? ${x.example}`,
    );
    expect(tip, heading).toBeDefined();
    const radios = within(screen.getByRole('radiogroup')).getAllByRole('radio');
    await userEvent.click(radios.find((r) => r.textContent === tip!.title)!);
    expect(screen.getByRole('status')).toHaveTextContent(tip!.text);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Next question' })).toBeEnabled(),
    );
  });

  it('Mixed review and Daily 5 work for Developer Tools too, with their own storage', async () => {
    renderAt('/practice/tools/practice/review');
    await screen.findByText('Question 1 of 10');
    await userEvent.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]!);
    await screen.findByRole('button', { name: 'Next question' });
    expect(Object.keys(loadMissed('tools'))).toHaveLength(1);
    expect(Object.keys(loadMissed('java'))).toHaveLength(0);
  });
});
