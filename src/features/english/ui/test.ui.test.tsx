import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { loadTestHistory } from '../data/testHistory';

setupAppDatabase('english-test-ui-test');

beforeEach(() => localStorage.clear());
afterEach(() => setLanguagePreference('en'));

const answers = () => within(screen.getByRole('group', { name: /^(Answers|Đáp án)$/ }));

describe('English test screen', () => {
  it('explains the test and offers to start it', async () => {
    renderAt('/practice/english/test');
    expect(
      await screen.findByRole('heading', { name: 'English test', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText('10 vocabulary questions')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start the test' })).toHaveAttribute(
      'href',
      '/practice/english/test/run',
    );
    expect(screen.queryByText('Recent results')).toBeNull();
  });

  it('runs 30 questions, then shows a level, each skill and keeps the result', async () => {
    renderAt('/practice/english/test/run');
    for (let i = 1; i <= 30; i++) {
      await screen.findByText(new RegExp(`^(Question ${i} of 30|Câu hỏi ${i}/30)$`));
      await userEvent.click(answers().getAllByRole('button')[0]!);
      await userEvent.click(
        screen.getByRole('button', { name: i === 30 ? 'See result' : 'Next question' }),
      );
    }
    expect(await screen.findByText(/^Estimated level: (A2|B1|B2|C1) · /)).toBeInTheDocument();
    for (const skill of ['Vocabulary', 'Word usage', 'Grammar', 'Reading']) {
      expect(screen.getAllByText(skill, { exact: false }).length).toBeGreaterThan(0);
    }
    const saved = loadTestHistory();
    expect(saved).toHaveLength(1);
    expect(saved[0]?.total).toBe(30);
  }, 60_000);

  it('shows earlier results on the start page', async () => {
    localStorage.setItem(
      'sf-english-test-history',
      JSON.stringify([{ date: '2026-03-01', correct: 21, total: 30, level: 'B2' }]),
    );
    renderAt('/practice/english/test');
    expect(await screen.findByText('Recent results')).toBeInTheDocument();
    expect(screen.getByText(/2026-03-01 · 21 of 30 correct · B2/)).toBeInTheDocument();
  });

  it('is in Vietnamese when the language is Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/english/test');
    expect(await screen.findByText('Bắt đầu bài kiểm tra')).toBeInTheDocument();
    expect(screen.getByText('10 câu từ vựng')).toBeInTheDocument();
  });
});
