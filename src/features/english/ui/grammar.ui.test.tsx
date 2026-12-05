import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguagePreference, viEntry } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { GRAMMAR_ITEMS, GRAMMAR_TOPICS, grammarCount, type GrammarItem } from '../domain/grammar';

setupAppDatabase('english-grammar-ui-test');

beforeEach(() => localStorage.clear());
afterEach(() => setLanguagePreference('en'));

const group = () => within(screen.getByRole('group', { name: /^(Answers|Đáp án)$/ }));
const options = () => group().getAllByRole('button');

/** The item behind the question on screen: same prompt and same set of options. */
function currentItem(): GrammarItem {
  const prompt = screen.getByRole('heading', { level: 2 }).textContent ?? '';
  const shown = options()
    .map((b) => b.textContent ?? '')
    .sort();
  const found = GRAMMAR_ITEMS.find(
    (item) => item.prompt === prompt && [...item.options].sort().join('|') === shown.join('|'),
  );
  if (!found) throw new Error(`no grammar item for "${prompt}"`);
  return found;
}

async function clickNext(last: boolean) {
  await userEvent.click(
    screen.getByRole('button', {
      name: last ? /^(See result|Xem kết quả)$/ : /^(Next question|Câu tiếp theo)$/,
    }),
  );
}

/** Answers the 10 questions, right or wrong, and returns the items in the order asked. */
async function playRun(correct: boolean): Promise<GrammarItem[]> {
  const asked: GrammarItem[] = [];
  for (let i = 1; i <= 10; i++) {
    await screen.findByText(new RegExp(`^(Question ${i} of 10|Câu hỏi ${i}/10)$`));
    const item = currentItem();
    asked.push(item);
    const target = options().find((b) =>
      correct ? b.textContent === item.answer : b.textContent !== item.answer,
    );
    await userEvent.click(target!);
    await clickNext(i === 10);
  }
  return asked;
}

describe('Grammar menu', () => {
  it('offers a mixed run and every topic with its description and size', async () => {
    renderAt('/practice/english/grammar');
    expect(await screen.findByRole('heading', { name: 'Grammar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^All topics \(mixed\)/ })).toHaveAttribute(
      'href',
      '/practice/english/grammar/mixed',
    );
    for (const topic of GRAMMAR_TOPICS) {
      const link = screen.getByRole('link', { name: new RegExp(`^${topic.label}`) });
      expect(link).toHaveAttribute('href', `/practice/english/grammar/${topic.id}`);
      expect(within(link).getByText(new RegExp(topic.description))).toBeInTheDocument();
      expect(
        within(link).getByText(new RegExp(`${grammarCount(topic.id)} questions`)),
      ).toBeInTheDocument();
    }
    expect(screen.getByText(/nothing here changes your review schedule/)).toBeInTheDocument();
  });

  it('opens a topic from the menu', async () => {
    renderAt('/practice/english/grammar');
    await userEvent.click(await screen.findByRole('link', { name: /^Modal verbs/ }));
    expect(await screen.findByText('Question 1 of 10')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Modal verbs' })).toBeInTheDocument();
  });

  it('sends an unknown topic back to the menu', async () => {
    renderAt('/practice/english/grammar/astrology');
    expect(await screen.findByRole('link', { name: /^All topics \(mixed\)/ })).toBeInTheDocument();
  });
});

describe('Grammar run', () => {
  it('asks ten questions of the chosen topic, explains each answer and scores them', async () => {
    renderAt('/practice/english/grammar/articles');
    await screen.findByText('Question 1 of 10');
    const asked: GrammarItem[] = [];
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const item = currentItem();
      asked.push(item);
      expect(item.topic).toBe('articles');
      expect(options().length).toBe(item.options.length);
      // Nothing is explained before the answer.
      expect(screen.queryByText(item.explanation)).toBeNull();
      await userEvent.click(options().find((b) => b.textContent === item.answer)!);
      // Colour is never the only signal: text says it is right, and why.
      expect(group().getByText('Correct')).toBeInTheDocument();
      expect(screen.getByText('Correct!')).toBeInTheDocument();
      expect(screen.getByText(item.explanation)).toBeInTheDocument();
      // The Vietnamese explanation appears after answering, even in the English UI.
      expect(screen.getByText(viEntry(item.explanation)!)).toBeInTheDocument();
      await clickNext(i === 10);
    }
    expect(new Set(asked.map((a) => a.id)).size).toBe(10);
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
    expect(screen.getByText('No misses. Every answer was right.')).toBeInTheDocument();
    expect(screen.getByText(/does not change your review schedule/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('sf-english-practice') ?? '{}')).toMatchObject({
      grammar: { bestCorrect: 10, bestTotal: 10, plays: 1 },
    });

    await userEvent.click(screen.getByRole('button', { name: 'Practise again' }));
    expect(await screen.findByText('Question 1 of 10')).toBeInTheDocument();
  });

  it('shows what the wrong answer was and lists every miss on the result screen', async () => {
    renderAt('/practice/english/grammar/mixed');
    await screen.findByText('Question 1 of 10');
    const first = currentItem();
    await userEvent.click(options().find((b) => b.textContent !== first.answer)!);
    expect(screen.getByText('Not this one')).toBeInTheDocument();
    expect(screen.getByText(/Not quite\. The answer is/)).toBeInTheDocument();
    expect(screen.getByText(first.explanation)).toBeInTheDocument();
    await clickNext(false);

    for (let i = 2; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const item = currentItem();
      await userEvent.click(options().find((b) => b.textContent !== item.answer)!);
      await clickNext(i === 10);
    }
    expect(await screen.findByText('0 of 10 correct')).toBeInTheDocument();
    const missed = screen.getByRole('region', { name: 'Questions to look at again' });
    expect(within(missed).getAllByRole('listitem')).toHaveLength(10);
    expect(within(missed).getAllByText(first.explanation).length).toBeGreaterThan(0);
  });

  it('draws questions from several topics in the mixed run', async () => {
    renderAt('/practice/english/grammar/mixed');
    await screen.findByText('Question 1 of 10');
    const asked: GrammarItem[] = [];
    for (let i = 1; i <= 10; i++) {
      await screen.findByText(`Question ${i} of 10`);
      const item = currentItem();
      asked.push(item);
      await userEvent.click(options().find((b) => b.textContent === item.answer)!);
      await clickNext(i === 10);
    }
    expect(new Set(asked.map((a) => a.id)).size).toBe(10);
    expect(new Set(asked.map((a) => a.topic)).size).toBeGreaterThan(2);
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
  });

  it('goes back to the grammar menu from the result', async () => {
    renderAt('/practice/english/grammar/passive');
    await playRun(true);
    expect(await screen.findByText('10 of 10 correct')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Back to Grammar' }));
    expect(await screen.findByRole('link', { name: /^All topics \(mixed\)/ })).toBeInTheDocument();
  });
});

describe('Grammar in Vietnamese', () => {
  it('translates the menu', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/grammar');
    expect(await screen.findByRole('heading', { name: 'Ngữ pháp' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Tất cả chủ đề \(trộn lẫn\)/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Mạo từ/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Câu bị động/ })).toBeInTheDocument();
    expect(screen.getAllByText(/câu hỏi/).length).toBeGreaterThan(0);
  });

  it('shows the Vietnamese explanation and sentence after answering, and a translated result', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/grammar/prepositions');
    await screen.findByText('Câu hỏi 1/10');
    const item = currentItem();
    // The instruction is translated; the teaching sentence stays English.
    expect(
      screen.getByText(new RegExp(`^Ngữ pháp · ${viEntry(item.instruction)}`)),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(item.prompt);
    await userEvent.click(options().find((b) => b.textContent !== item.answer)!);
    expect(screen.getByText('Không phải đáp án này')).toBeInTheDocument();
    expect(screen.getByText(item.explanation)).toBeInTheDocument();
    expect(screen.getByText(viEntry(item.explanation)!)).toBeInTheDocument();
    if (viEntry(item.prompt)) expect(screen.getByText(viEntry(item.prompt)!)).toBeInTheDocument();
    await clickNext(false);

    for (let i = 2; i <= 10; i++) {
      await screen.findByText(`Câu hỏi ${i}/10`);
      const next = currentItem();
      await userEvent.click(options().find((b) => b.textContent === next.answer)!);
      await clickNext(i === 10);
    }
    expect(await screen.findByText('Đúng 9/10 câu')).toBeInTheDocument();
    expect(screen.getByText('Các câu cần xem lại')).toBeInTheDocument();
  });
});
