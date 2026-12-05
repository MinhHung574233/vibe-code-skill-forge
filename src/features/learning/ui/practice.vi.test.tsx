import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { TIPS } from '@/features/tools/domain/tips';
import { setLanguagePreference, t, viEntry } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';

setupAppDatabase('learning-practice-vi-test');
beforeEach(() => localStorage.clear());
afterEach(() => setLanguagePreference('en'));

describe('practice in Vietnamese', () => {
  it('translates the Practice section and its empty states', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/tools');
    expect(await screen.findByRole('heading', { name: 'Luyện tập', level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /5 câu mỗi ngày/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ôn tập tổng hợp/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Điểm yếu/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Luyện theo chủ đề/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Luyện lệnh/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ghép với tác vụ/ })).toBeInTheDocument();
    expect(screen.getByText('Chưa có. Những câu bạn làm sai sẽ hiện ở đây.')).toBeInTheDocument();
    expect(
      screen.getByText('Không cần bấm giờ: thời gian luyện tập của bạn được tính tự động.'),
    ).toBeInTheDocument();
  });

  it('shows the Weak spots empty state in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/java/practice/weak');
    expect(await screen.findByText('Chưa có điểm yếu')).toBeInTheDocument();
  });

  it('runs a command drill in Vietnamese: task translated, commands untouched, feedback translated', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/tools/practice/commands');
    expect(await screen.findByText('Câu hỏi 1/10')).toBeInTheDocument();
    const heading = (await screen.findByRole('heading', { level: 2 })).textContent ?? '';
    const tip = TIPS.find(
      (x) => x.example && heading === `Lệnh hoặc phím tắt nào làm việc này? ${t(x.title)}`,
    );
    expect(tip, heading).toBeDefined();
    // some titles (an IntelliJ feature name such as "Find Action") are deliberately the same in both languages
    expect(viEntry(tip!.title)).toBeDefined();

    const radios = within(screen.getByRole('radiogroup')).getAllByRole('radio');
    // Commands are shown exactly as typed.
    expect(radios.some((r) => r.textContent === tip!.example)).toBe(true);
    const wrong = radios.find((r) => r.textContent !== tip!.example)!;
    await userEvent.click(wrong);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Chưa đúng.');
    expect(status).toHaveTextContent(`Đáp án đúng là: ${tip!.example}.`);
    expect(status).toHaveTextContent(t(tip!.text));
    expect(screen.getByText('Đáp án của bạn')).toBeInTheDocument();
    expect(screen.getByText('Đúng')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Câu tiếp theo' })).toBeInTheDocument();
  });

  it('shows the Daily 5 progress and the summary in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/java/practice/daily');
    await screen.findByText('Câu hỏi 1/5');
    for (let i = 0; i < 5; i++) {
      await userEvent.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]!);
      await userEvent.click(
        screen.getByRole('button', { name: i === 4 ? 'Xem tổng kết' : 'Câu tiếp theo' }),
      );
    }
    expect(await screen.findByText(/^Đúng \d\/5 câu$/)).toBeInTheDocument();
    expect(screen.getByText('Chuỗi 1 ngày')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Luyện tập lại' })).toBeInTheDocument();
  });
});
