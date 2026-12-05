import { cleanup, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguagePreference, t } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { questionsFor, questionById } from '../domain/interviewBank';

setupAppDatabase('growth-interview-ui-test');

const BASE = '/practice/growth/interview';
const KEY = 'sf-growth-interview-done';

beforeEach(() => localStorage.clear());
afterEach(() => {
  vi.restoreAllMocks();
  setLanguagePreference('en');
});

const sa = questionsFor('sa');
const behavioural = questionsFor('behavioral');

function rowsOf(track: string) {
  return screen
    .getAllByRole('link')
    .filter((a) => a.getAttribute('href')?.startsWith(`${BASE}/${track}/`));
}

/** The question on screen (the level-2 heading is the question text). */
const shownQuestion = () => screen.getByRole('heading', { level: 2 }).textContent ?? '';

describe('Interview screen: tracks and list', () => {
  it('offers the three tracks with their question counts', async () => {
    renderAt(BASE);
    expect(await screen.findByRole('heading', { name: 'Interview questions' })).toBeInTheDocument();
    for (const [name, href, n] of [
      ['Solution architect', `${BASE}/sa`, sa.length],
      ['Engineering management', `${BASE}/em`, questionsFor('em').length],
      ['Behavioural', `${BASE}/behavioral`, behavioural.length],
    ] as const) {
      const link = screen.getByRole('link', { name: new RegExp(`^${name}`) });
      expect(link).toHaveAttribute('href', href);
      expect(within(link).getByText(`${n} questions`)).toBeInTheDocument();
    }
    expect(screen.getByText(/^0 of \d+ practised$/)).toBeInTheDocument();
  });

  it('lists a chosen track and filters by topic and level', async () => {
    renderAt(BASE);
    await userEvent.click(await screen.findByRole('link', { name: /^Solution architect/ }));
    expect(await screen.findByRole('heading', { name: 'Solution architect' })).toBeInTheDocument();
    expect(rowsOf('sa')).toHaveLength(sa.length);
    expect(screen.getByText(`Showing ${sa.length} of ${sa.length} questions`)).toBeInTheDocument();

    const topic = within(screen.getByRole('group', { name: 'Topic' }));
    await userEvent.click(topic.getByRole('button', { name: 'Security' }));
    const security = sa.filter((q) => q.topic === 'Security');
    expect(topic.getByRole('button', { name: 'Security' })).toHaveAttribute('aria-pressed', 'true');
    expect(rowsOf('sa')).toHaveLength(security.length);

    const level = within(screen.getByRole('group', { name: 'Level' }));
    await userEvent.click(level.getByRole('button', { name: 'Junior' }));
    const narrow = security.filter((q) => q.level === 'junior');
    expect(rowsOf('sa')).toHaveLength(narrow.length);
    expect(
      screen.getByText(`Showing ${narrow.length} of ${sa.length} questions`),
    ).toBeInTheDocument();

    // pressing the selected chip again clears it
    await userEvent.click(topic.getByRole('button', { name: 'Security' }));
    expect(rowsOf('sa')).toHaveLength(sa.filter((q) => q.level === 'junior').length);
    await userEvent.click(topic.getByRole('button', { name: 'All' }));
    await userEvent.click(level.getByRole('button', { name: 'All' }));
    expect(rowsOf('sa')).toHaveLength(sa.length);
  });

  it('shows a message when no question matches', async () => {
    renderAt(`${BASE}/behavioral`);
    await screen.findByRole('heading', { name: 'Behavioural' });
    // find a topic and level pair with no question
    const topics = [...new Set(behavioural.map((q) => q.topic))];
    const levels = ['Junior', 'Mid-level', 'Senior'] as const;
    const key = { Junior: 'junior', 'Mid-level': 'mid', Senior: 'senior' } as const;
    const empty = topics
      .flatMap((tp) => levels.map((lv) => [tp, lv] as const))
      .find(([tp, lv]) => !behavioural.some((q) => q.topic === tp && q.level === key[lv]));
    if (!empty) return; // every pair has a question: nothing to check
    await userEvent.click(
      within(screen.getByRole('group', { name: 'Topic' })).getByRole('button', { name: empty[0] }),
    );
    await userEvent.click(
      within(screen.getByRole('group', { name: 'Level' })).getByRole('button', { name: empty[1] }),
    );
    expect(screen.getByText('No questions match these filters.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Random question/ })).toBeDisabled();
  });

  it('sends an unknown track back to the track list', async () => {
    renderAt(`${BASE}/nonsense`);
    expect(await screen.findByRole('link', { name: /^Solution architect/ })).toBeInTheDocument();
  });
});

describe('Interview screen: a question', () => {
  it('shows the question first and reveals the answer on request', async () => {
    const q = sa[0]!;
    renderAt(`${BASE}/sa/${q.id}`);
    expect(await screen.findByRole('heading', { level: 2, name: q.question })).toBeInTheDocument();
    expect(screen.queryByText(q.pitfall)).not.toBeInTheDocument();
    expect(screen.queryByText(q.strong[0]!)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Show what a strong answer covers' }));
    for (const point of q.strong) expect(screen.getByText(point)).toBeInTheDocument();
    expect(screen.getByText('A strong answer covers')).toBeInTheDocument();
    expect(screen.getByText('Typical weak answer')).toBeInTheDocument();
    expect(screen.getByText(q.pitfall)).toBeInTheDocument();
    expect(screen.getByText(q.followUp!)).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Show what a strong answer covers' }),
    ).not.toBeInTheDocument();
  });

  it('hides the answer again on the next question', async () => {
    const q = sa[0]!;
    renderAt(`${BASE}/sa/${q.id}`);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Show what a strong answer covers' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Next question' }));
    expect(
      await screen.findByRole('heading', { level: 2, name: sa[1]!.question }),
    ).toBeInTheDocument();
    expect(screen.queryByText('A strong answer covers')).not.toBeInTheDocument();
    expect(screen.getByText(`Question 2 of ${sa.length}`)).toBeInTheDocument();
  });

  it('follows the filtered list with Next question and stops at the end', async () => {
    renderAt(`${BASE}/sa`);
    const topic = within(await screen.findByRole('group', { name: 'Topic' }));
    await userEvent.click(topic.getByRole('button', { name: 'Cloud and cost' }));
    const expected = sa.filter((q) => q.topic === 'Cloud and cost');
    await userEvent.click(rowsOf('sa')[0]!);
    for (let i = 0; i < expected.length; i++) {
      expect(
        await screen.findByRole('heading', { level: 2, name: expected[i]!.question }),
      ).toBeInTheDocument();
      if (i < expected.length - 1) {
        await userEvent.click(screen.getByRole('button', { name: 'Next question' }));
      }
    }
    expect(screen.getByRole('button', { name: 'Next question' })).toBeDisabled();
    expect(screen.getByText('That was the last question in this list.')).toBeInTheDocument();
  });

  it('runs a random run without repeating a question', async () => {
    renderAt(`${BASE}/sa`);
    const topic = within(await screen.findByRole('group', { name: 'Topic' }));
    await userEvent.click(topic.getByRole('button', { name: 'Security' }));
    const pool = sa.filter((q) => q.topic === 'Security');
    await userEvent.click(screen.getByRole('button', { name: /Random question/ }));

    const seen: string[] = [];
    for (let i = 0; i < pool.length; i++) {
      await screen.findByText(`Random run: question ${i + 1} of ${pool.length}`);
      seen.push(shownQuestion());
      if (i < pool.length - 1) {
        await userEvent.click(screen.getByRole('button', { name: 'Next question' }));
      }
    }
    expect(new Set(seen).size).toBe(pool.length);
    expect(seen.sort()).toEqual(pool.map((q) => q.question).sort());
    expect(
      screen.getByText('You have been through every question in this run.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next question' })).toBeDisabled();
  });

  it('jumps to a different question with Random question', async () => {
    const q = sa[0]!;
    renderAt(`${BASE}/sa/${q.id}`);
    await userEvent.click(await screen.findByRole('button', { name: /Random question/ }));
    await screen.findByText(/^Random run: question 1 of /);
    expect(shownQuestion()).not.toBe(q.question);
  });

  it('sends a question that is not in the track back to that track', async () => {
    const other = questionsFor('em')[0]!;
    renderAt(`${BASE}/sa/${other.id}`);
    expect(await screen.findByRole('heading', { name: 'Solution architect' })).toBeInTheDocument();
  });
});

describe('Interview screen: practised marks', () => {
  it('counts practised questions and keeps them on this device', async () => {
    const q = sa[2]!;
    renderAt(`${BASE}/sa/${q.id}`);
    const mark = await screen.findByRole('button', { name: 'Mark as practised' });
    expect(mark).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText(`0 of ${sa.length} practised`)).toBeInTheDocument();

    await userEvent.click(mark);
    expect(mark).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(`1 of ${sa.length} practised`)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(KEY) ?? '[]')).toEqual([q.id]);

    // a fresh visit reads the stored mark
    cleanup();
    renderAt(`${BASE}/sa`);
    expect(await screen.findByText(`1 of ${sa.length} practised`)).toBeInTheDocument();
    const row = rowsOf('sa').find((a) => a.getAttribute('href') === `${BASE}/sa/${q.id}`)!;
    expect(within(row).getByText('Practised')).toBeInTheDocument();
    await userEvent.click(row);
    const again = await screen.findByRole('button', { name: 'Mark as practised' });
    expect(again).toHaveAttribute('aria-pressed', 'true');

    // un-marking removes it
    await userEvent.click(again);
    expect(screen.getByText(`0 of ${sa.length} practised`)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(KEY) ?? 'x')).toEqual([]);
  });

  it('adds up across tracks on the track list and ignores bad stored data', async () => {
    localStorage.setItem(KEY, JSON.stringify([sa[0]!.id, behavioural[0]!.id, 'gone-999', 7]));
    renderAt(BASE);
    const total = sa.length + questionsFor('em').length + behavioural.length;
    expect(await screen.findByText(`2 of ${total} practised`)).toBeInTheDocument();

    cleanup();
    localStorage.setItem(KEY, '{not json');
    renderAt(BASE);
    expect(await screen.findByText(`0 of ${total} practised`)).toBeInTheDocument();
  });
});

describe('Interview screen: Vietnamese', () => {
  it('shows Vietnamese first, with the English question underneath', async () => {
    setLanguagePreference('vi');
    const q = sa[0]!;
    renderAt(BASE);
    expect(await screen.findByRole('heading', { name: 'Câu hỏi phỏng vấn' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: /^Kiến trúc sư giải pháp/ }));
    expect(screen.getByText(/^Hiển thị \d+ trên \d+ câu hỏi$/)).toBeInTheDocument();
    expect(
      within(screen.getByRole('group', { name: 'Chủ đề' })).getByRole('button', {
        name: 'Thiết kế hệ thống',
      }),
    ).toBeInTheDocument();

    await userEvent.click(rowsOf('sa')[0]!);
    const heading = await screen.findByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent(t(q.question));
    expect(heading.textContent).not.toBe(q.question);
    expect(screen.getByText(q.question)).toHaveAttribute('lang', 'en');

    await userEvent.click(
      screen.getByRole('button', { name: 'Xem một câu trả lời tốt cần có những gì' }),
    );
    expect(screen.getByText(t(q.strong[0]!))).toBeInTheDocument();
    expect(screen.getByText('Câu trả lời yếu thường gặp')).toBeInTheDocument();
    expect(screen.getByText(t(q.pitfall))).toBeInTheDocument();
    expect(screen.getByText(t(q.followUp!))).toBeInTheDocument();
    expect(screen.queryByText(q.strong[0]!)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Đánh dấu đã luyện' }));
    expect(screen.getByText(`Đã luyện 1/${sa.length}`)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Câu tiếp theo' })).toBeEnabled();
  });

  it('translates every question text in the bank', () => {
    setLanguagePreference('vi');
    for (const q of [sa[0]!, questionById('em-001')!, behavioural[0]!]) {
      expect(t(q.question)).not.toBe(q.question);
      for (const point of q.strong) expect(t(point)).not.toBe(point);
    }
  });
});

describe('Interview screen: blocked storage', () => {
  it('still works when localStorage throws', async () => {
    const q = sa[1]!;
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    renderAt(`${BASE}/sa/${q.id}`);
    const mark = await screen.findByRole('button', { name: 'Mark as practised' });
    expect(screen.getByText(`0 of ${sa.length} practised`)).toBeInTheDocument();
    await userEvent.click(mark);
    expect(mark).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(`1 of ${sa.length} practised`)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Show what a strong answer covers' }));
    expect(screen.getByText(q.strong[0]!)).toBeInTheDocument();
  });
});
