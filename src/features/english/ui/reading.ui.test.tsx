import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { viEntry, setLanguagePreference } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { READING_PASSAGES, readingMinutes } from '../domain/reading';

setupAppDatabase('english-reading-ui-test');

const DONE_KEY = 'sf-english-reading-done';
const PASSAGE = READING_PASSAGES.find((p) => p.id === 'release-notes-2-4')!;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  setLanguagePreference('en');
});

const group = () => within(screen.getByRole('group', { name: /^(Answers|Đáp án)$/ }));

/** The right option for the question on screen, found from its prompt. */
function rightOption(passage = PASSAGE): HTMLElement {
  const prompt = screen.getByRole('heading', { level: 2 }).textContent ?? '';
  const source = passage.questions.find((q) => q.prompt === prompt);
  if (!source) throw new Error(`no question for "${prompt}"`);
  const button = group()
    .getAllByRole('button')
    .find((b) => b.textContent?.startsWith(source.answer) ?? false);
  if (!button) throw new Error(`no option "${source.answer}"`);
  return button;
}

async function answerAll(passage = PASSAGE) {
  for (let i = 1; i <= 4; i++) {
    await screen.findByText(new RegExp(`^(Question ${i} of 4|Câu (hỏi )?${i}/4)$`));
    await userEvent.click(rightOption(passage));
    await userEvent.click(
      screen.getByRole('button', {
        name: i === 4 ? /^(See result|Xem kết quả)$/ : /^(Next question|Câu tiếp theo)$/,
      }),
    );
  }
}

describe('Reading list', () => {
  it('lists every passage with its genre, level and reading time, and a random row first', async () => {
    renderAt('/practice/english/reading');
    expect(await screen.findByRole('heading', { name: 'Reading', level: 1 })).toBeInTheDocument();
    const rows = within(screen.getByRole('region', { name: 'All passages' })).getAllByRole(
      'listitem',
    );
    expect(rows).toHaveLength(READING_PASSAGES.length);
    for (const p of READING_PASSAGES) {
      const link = screen.getByRole('link', { name: new RegExp(`^${p.title}`) });
      expect(link).toHaveAttribute('href', `/practice/english/reading/${p.id}`);
      expect(link).toHaveTextContent(p.genre);
      expect(link).toHaveTextContent(`${readingMinutes(p)} min read`);
    }
    expect(screen.getByRole('button', { name: /^Random passage/ })).toBeInTheDocument();
    expect(screen.getByText(`0 of ${READING_PASSAGES.length} texts finished`)).toBeInTheDocument();
    expect(screen.queryByText('Done')).toBeNull();
  });

  it('marks passages finished before, and keeps working when storage is blocked', async () => {
    localStorage.setItem(DONE_KEY, JSON.stringify([PASSAGE.id, 'not-a-passage']));
    renderAt('/practice/english/reading');
    const row = (await screen.findByRole('link', { name: new RegExp(`^${PASSAGE.title}`) }))
      .parentElement!;
    expect(within(row).getByText('Done')).toBeInTheDocument();
    expect(screen.getAllByText('Done')).toHaveLength(1);
  });

  it('shows the list without a marker when storage throws', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    renderAt('/practice/english/reading');
    const region = await screen.findByRole('region', { name: 'All passages' });
    expect(within(region).getAllByRole('listitem')).toHaveLength(READING_PASSAGES.length);
    expect(screen.queryByText('Done')).toBeNull();
  });

  it('opens a random passage from the first row', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    renderAt('/practice/english/reading');
    await userEvent.click(await screen.findByRole('button', { name: /^Random passage/ }));
    expect(await screen.findByText('Question 1 of 4')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Reading text' })).toBeInTheDocument();
  });

  it('says so when a text does not exist', async () => {
    renderAt('/practice/english/reading/no-such-text');
    expect(await screen.findByText('This text was not found.')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Choose another text from the reading list.' }),
    ).toHaveAttribute('href', '/practice/english/reading');
  });
});

describe('Reading a passage', () => {
  it('shows the text with the first question, and explains the answer only after answering', async () => {
    renderAt(`/practice/english/reading/${PASSAGE.id}`);
    expect(await screen.findByText('Question 1 of 4')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: PASSAGE.title, level: 1 })).toBeInTheDocument();
    const text = screen.getByRole('group', { name: 'Reading text' });
    for (const paragraph of PASSAGE.paragraphs) {
      expect(within(text).getByText(paragraph)).toBeInTheDocument();
    }
    const source = PASSAGE.questions[0]!;
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(source.prompt);
    expect(group().getAllByRole('button')).toHaveLength(source.options.length);
    expect(screen.queryByText(source.explanation)).toBeNull();
    expect(screen.queryByText('Show the Vietnamese translation of the text')).toBeNull();

    await userEvent.click(rightOption());
    expect(screen.getByText('Correct!')).toBeInTheDocument();
    expect(screen.getByText(source.explanation)).toBeInTheDocument();
    expect(screen.getByText('Show the Vietnamese translation of the text')).toBeInTheDocument();
  });

  it('offers the Vietnamese translation after answering, in the Vietnamese UI', async () => {
    setLanguagePreference('vi');
    renderAt(`/practice/english/reading/${PASSAGE.id}`);
    await screen.findByText(/^Câu (hỏi )?1\/4$/);
    expect(screen.queryByText('Xem bản dịch tiếng Việt của đoạn văn')).toBeNull();
    for (const paragraph of PASSAGE.paragraphs) {
      expect(screen.queryByText(viEntry(paragraph)!)).toBeNull();
    }
    await userEvent.click(rightOption());
    const toggle = screen.getByText('Xem bản dịch tiếng Việt của đoạn văn');
    await userEvent.click(toggle);
    for (const paragraph of PASSAGE.paragraphs) {
      expect(screen.getByText(viEntry(paragraph)!)).toBeInTheDocument();
    }
    // The English reason is followed by its Vietnamese gloss.
    expect(screen.getByText(PASSAGE.questions[0]!.explanation)).toBeInTheDocument();
    expect(screen.getByText(viEntry(PASSAGE.questions[0]!.explanation)!)).toBeInTheDocument();
  });

  it('marks the passage done when the four questions are finished, and shows it in the list', async () => {
    renderAt(`/practice/english/reading/${PASSAGE.id}`);
    await answerAll();
    expect(await screen.findByText('4 of 4 correct')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(DONE_KEY) ?? '[]')).toEqual([PASSAGE.id]);
    expect(JSON.parse(localStorage.getItem('sf-english-practice') ?? '{}')).toMatchObject({
      reading: { bestCorrect: 4, bestTotal: 4, plays: 1 },
    });

    // Back to the list: the passage now carries the Done marker.
    await userEvent.click(screen.getByRole('link', { name: /^Back to Reading$/ }));
    const row = (await screen.findByRole('link', { name: new RegExp(`^${PASSAGE.title}`) }))
      .parentElement!;
    expect(within(row).getByText('Done')).toBeInTheDocument();
    expect(screen.getByText(`1 of ${READING_PASSAGES.length} texts finished`)).toBeInTheDocument();
  });

  it('does not mark a passage done before the last question', async () => {
    renderAt(`/practice/english/reading/${PASSAGE.id}`);
    await screen.findByText('Question 1 of 4');
    await userEvent.click(rightOption());
    await userEvent.click(screen.getByRole('button', { name: 'Next question' }));
    expect(localStorage.getItem(DONE_KEY)).toBeNull();
  });

  it('finishes and lists a missed question when storage is blocked for writing', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    renderAt(`/practice/english/reading/${PASSAGE.id}`);
    for (let i = 1; i <= 4; i++) {
      await screen.findByText(`Question ${i} of 4`);
      const prompt = screen.getByRole('heading', { level: 2 }).textContent ?? '';
      const source = PASSAGE.questions.find((q) => q.prompt === prompt)!;
      const wrong = group()
        .getAllByRole('button')
        .find((b) => !(b.textContent?.startsWith(source.answer) ?? false))!;
      await userEvent.click(wrong);
      await userEvent.click(
        screen.getByRole('button', { name: i === 4 ? 'See result' : 'Next question' }),
      );
    }
    expect(await screen.findByText('0 of 4 correct')).toBeInTheDocument();
    expect(screen.getByText('Questions to look at again')).toBeInTheDocument();
  });
});
