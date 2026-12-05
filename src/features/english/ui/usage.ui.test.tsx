import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguagePreference, viEntry } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import type { ExerciseQuestion } from '../domain/exercise';
import {
  allCollocationQuestions,
  allOddOneOutQuestions,
  allSynonymQuestions,
  allWordFormQuestions,
} from '../domain/usage';
import type { UsageMode } from './UsageScreens';

setupAppDatabase('english-usage-ui-test');

beforeEach(() => localStorage.clear());
afterEach(() => setLanguagePreference('en'));

const MODES: { mode: UsageMode; title: string; viTitle: string; pool: () => ExerciseQuestion[] }[] =
  [
    {
      mode: 'synonyms',
      title: 'Synonyms and opposites',
      viTitle: 'Từ đồng nghĩa và trái nghĩa',
      pool: () => allSynonymQuestions(),
    },
    {
      mode: 'word-forms',
      title: 'Word forms',
      viTitle: 'Dạng từ',
      pool: () => allWordFormQuestions(),
    },
    {
      mode: 'collocations',
      title: 'Collocations',
      viTitle: 'Cụm từ đi cùng nhau',
      pool: () => allCollocationQuestions(),
    },
    {
      mode: 'odd-one-out',
      title: 'Odd one out',
      viTitle: 'Tìm từ khác loại',
      pool: () => allOddOneOutQuestions(),
    },
  ];

const group = () => within(screen.getByRole('group', { name: /^(Answers|Đáp án)$/ }));
const options = () => group().getAllByRole('button');

/** The question on screen: found by its prompt, which every question of a kind has to itself. */
function shown(pool: readonly ExerciseQuestion[]): ExerciseQuestion {
  const prompt = screen.getByRole('heading', { level: 2 }).textContent ?? '';
  const found = pool.find((q) => q.prompt === prompt);
  if (!found) throw new Error(`no question for "${prompt}"`);
  return found;
}

/** The pool is built separately, so options are matched by their text, not by position. */
const rightButton = (q: ExerciseQuestion): HTMLElement =>
  options().find((b) => b.textContent === q.options[q.correct])!;
const wrongButton = (q: ExerciseQuestion): HTMLElement =>
  options().find((b) => b.textContent !== q.options[q.correct])!;

async function next(last: boolean) {
  await userEvent.click(
    screen.getByRole('button', {
      name: last ? /^(See result|Xem kết quả)$/ : /^(Next question|Câu tiếp theo)$/,
    }),
  );
}

describe.each(MODES)('$title', ({ mode, title, pool }) => {
  it('renders a question with four options and its kind, then explains the answer in English and Vietnamese', async () => {
    renderAt(`/practice/english/${mode}`);
    expect(await screen.findByText('Question 1 of 10')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    const questions = pool();
    const q = shown(questions);
    expect(options()).toHaveLength(4);
    expect(screen.getByText(`${q.kind} · ${q.instruction}`)).toBeInTheDocument();
    // Nothing is explained before the answer.
    expect(screen.queryByText(q.explanation)).toBeNull();
    expect(screen.queryByText(/^In Vietnamese: /)).toBeNull();

    await userEvent.click(rightButton(q));
    expect(group().getByText('Correct')).toBeInTheDocument();
    expect(screen.getByText('Correct!')).toBeInTheDocument();
    expect(screen.getByText(q.explanation)).toBeInTheDocument();
    const vi = viEntry(q.explanation);
    expect(vi).toBeDefined();
    expect(screen.getByText(vi!)).toBeInTheDocument();
    expect(screen.getAllByText(/^In Vietnamese:/).length).toBeGreaterThan(0);
  });

  it('keeps score over ten questions and records the best on this device', async () => {
    renderAt(`/practice/english/${mode}`);
    const questions = pool();
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const q = shown(questions);
      // The first question is answered wrongly, the rest rightly.
      await userEvent.click(i === 1 ? wrongButton(q) : rightButton(q));
      if (i === 1) {
        expect(screen.getByText('Not this one')).toBeInTheDocument();
        expect(screen.getByText(/Not quite\. The answer is/)).toBeInTheDocument();
      }
      await next(i === 10);
    }
    expect(await screen.findByText('9 of 10 correct')).toBeInTheDocument();
    expect(screen.getByText('Questions to look at again')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('sf-english-practice') ?? '{}')).toMatchObject({
      [mode]: { bestCorrect: 9, bestTotal: 10, plays: 1 },
    });
    await userEvent.click(screen.getByRole('button', { name: 'Practise again' }));
    expect(await screen.findByText('Question 1 of 10')).toBeInTheDocument();
  });
});

describe('in Vietnamese', () => {
  for (const { mode, viTitle, pool } of MODES) {
    it(`${mode}: shows the question, the answer feedback and the explanation in Vietnamese`, async () => {
      setLanguagePreference('vi');
      renderAt(`/practice/english/${mode}`);
      expect(await screen.findByText(/^Câu (hỏi )?1\/10$/)).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 1, name: viTitle })).toBeInTheDocument();
      const q = shown(pool());
      expect(
        screen.getByText(`${viEntry(q.kind)} · ${viEntry(q.instruction)}`),
      ).toBeInTheDocument();

      await userEvent.click(wrongButton(q));
      expect(screen.getByText('Không phải đáp án này')).toBeInTheDocument();
      expect(screen.getByText(/Chưa đúng\. Đáp án là/)).toBeInTheDocument();
      // The English explanation stays; its Vietnamese version and the prompt's follow.
      expect(screen.getByText(q.explanation)).toBeInTheDocument();
      expect(screen.getByText(viEntry(q.explanation)!)).toBeInTheDocument();
      expect(screen.getByText(viEntry(q.prompt)!)).toBeInTheDocument();
      expect(screen.getAllByText(/^Tiếng Việt:/).length).toBeGreaterThan(0);
    });
  }

  it('lists a missed question again at the end, with the answer and both explanations', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/odd-one-out');
    const pool = allOddOneOutQuestions();
    const missed: ExerciseQuestion[] = [];
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(/^Câu (hỏi )?\d+\/10$/);
      const q = shown(pool);
      if (i <= 2) {
        missed.push(q);
        await userEvent.click(wrongButton(q));
      } else {
        await userEvent.click(rightButton(q));
      }
      await next(i === 10);
    }
    expect(await screen.findByText('Đúng 8/10 câu')).toBeInTheDocument();
    for (const q of missed) {
      expect(screen.getByText(q.explanation)).toBeInTheDocument();
      expect(screen.getByText(viEntry(q.explanation)!)).toBeInTheDocument();
    }
  });
});
