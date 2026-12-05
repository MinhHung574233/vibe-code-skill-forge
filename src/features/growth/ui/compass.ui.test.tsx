import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { COMPASS_KEY, loadCompass, saveSnapshot } from '../data/compassStore';
import {
  COMPASS_SKILLS,
  GROUPS,
  PREFERENCE_ITEMS,
  scoreCompass,
  type Choice,
} from '../domain/compass';

setupAppDatabase('growth-compass-ui-test');

beforeEach(() => localStorage.clear());
afterEach(() => {
  setLanguagePreference('en');
  localStorage.clear();
});

const NEXT = /^(Next step|Bước tiếp theo)$/;

/** Rates every skill on the page that is showing, using `rating` for all but those overridden. */
async function ratePage(rating: number, overrides: Record<string, number> = {}) {
  for (const group of screen.getAllByRole('radiogroup')) {
    const name = group.getAttribute('aria-labelledby');
    const label = name ? (document.getElementById(name)?.textContent ?? '') : '';
    const wanted = overrides[label] ?? rating;
    const radios = within(group).getAllByRole('radio');
    await userEvent.click(radios[wanted - 1]!);
  }
}

async function rateAll(rating: number, overrides: Record<string, number> = {}) {
  for (let page = 0; page < GROUPS.length; page++) {
    await ratePage(rating, overrides);
    await userEvent.click(screen.getByRole('button', { name: NEXT }));
  }
}

async function answerAll(towards: 'sa' | 'em') {
  for (const group of screen.getAllByRole('radiogroup')) {
    const prompt = document.getElementById(
      group.getAttribute('aria-labelledby') ?? '',
    )?.textContent;
    const item = PREFERENCE_ITEMS.find((p) => p.prompt === prompt);
    if (!item) continue;
    const choice: Choice = item.a.track === towards ? 'a' : 'b';
    await userEvent.click(within(group).getAllByRole('radio')[choice === 'a' ? 0 : 1]!);
  }
}

describe('Career compass', () => {
  it('walks from the intro through rating and questions to the results, and remembers them', async () => {
    renderAt('/practice/growth/compass');
    expect(await screen.findByRole('heading', { name: 'Career compass' })).toBeInTheDocument();
    expect(screen.getByText(/mirror, not a verdict/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Start the compass' }));

    // Rating step: nothing is chosen, so you cannot continue.
    const next = screen.getByRole('button', { name: NEXT });
    expect(next).toBeDisabled();
    expect(screen.getByText(/Part 1 of 5: Technical depth/)).toBeInTheDocument();
    const groups = screen.getAllByRole('radiogroup');
    expect(groups.length).toBe(COMPASS_SKILLS.filter((s) => s.group === 'technical').length);
    for (const g of groups) {
      expect(g).toHaveAccessibleName();
      expect(within(g).getAllByRole('radio')).toHaveLength(5);
    }
    // First radio is the tab stop while nothing is selected.
    expect(within(groups[0]!).getAllByRole('radio')[0]).toHaveAttribute('tabindex', '0');

    await ratePage(4);
    expect(within(groups[0]!).getByRole('radio', { name: '4 out of 5' })).toBeChecked();
    expect(next).toBeEnabled();
    await userEvent.click(next);
    for (let page = 1; page < GROUPS.length; page++) {
      await ratePage(page === 1 ? 5 : 2);
      await userEvent.click(screen.getByRole('button', { name: NEXT }));
    }

    // Preference step: all ten questions must be answered.
    expect(screen.getByText(/Part 5 of 5: What energises you/)).toBeInTheDocument();
    const see = screen.getByRole('button', { name: 'See your result' });
    expect(see).toBeDisabled();
    expect(screen.getAllByRole('radiogroup')).toHaveLength(10);
    await answerAll('sa');
    expect(see).toBeEnabled();
    await userEvent.click(see);

    expect(
      await screen.findByRole('heading', { name: 'You lean towards Solution Architect' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('progressbar', { name: 'Readiness: Solution Architect' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('progressbar', { name: 'Readiness: Engineering Manager' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Biggest gaps: Solution Architect'.toUpperCase(), { exact: false }),
    ).toBeInTheDocument();

    // Links to the lessons and tools, using the path ids.
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(hrefs.some((h) => /^\/practice\/growth\/path\/[a-z-]+$/.test(h ?? ''))).toBe(true);
    expect(hrefs).toContain('/practice/growth/glossary');
    expect(screen.getAllByRole('link', { name: /^Study: / }).length).toBeGreaterThan(0);

    const today = loadCompass().snapshots;
    expect(today).toHaveLength(1);
    expect(
      screen.getByText(`Rated ${today[0]!.date}: SA ${today[0]!.sa}, EM ${today[0]!.em}`),
    ).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(COMPASS_KEY)!)).toMatchObject({ v: 1 });
  });

  it('opens straight on the last result and retakes from the previous ratings', async () => {
    const ratings = Object.fromEntries(COMPASS_SKILLS.map((s) => [s.id, 3]));
    const preferences = Object.fromEntries(PREFERENCE_ITEMS.map((p) => [p.id, 'a' as const]));
    const earlier = scoreCompass(ratings, preferences);
    saveSnapshot({
      ratings,
      preferences,
      sa: earlier.readiness.sa,
      em: earlier.readiness.em,
      date: '2026-01-10',
    });

    renderAt('/practice/growth/compass');
    expect(await screen.findByText(/^Rated 2026-01-10: SA \d+, EM \d+$/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Retake the compass' }));
    // Starts from the previous ratings: every skill already shows 3 and Next is enabled.
    for (const group of screen.getAllByRole('radiogroup')) {
      expect(within(group).getByRole('radio', { name: '3 out of 5' })).toBeChecked();
    }
    expect(screen.getByRole('button', { name: NEXT })).toBeEnabled();

    // Change one skill, go through the rest, and finish.
    await userEvent.click(
      within(screen.getAllByRole('radiogroup')[0]!).getByRole('radio', { name: '5 out of 5' }),
    );
    for (let page = 0; page < GROUPS.length; page++) {
      await userEvent.click(screen.getByRole('button', { name: NEXT }));
    }
    // Previous answers are kept, so the result is available at once.
    await userEvent.click(screen.getByRole('button', { name: 'See your result' }));

    expect(await screen.findByText(/^Rated 2026-01-10: SA \d+, EM \d+$/)).toBeInTheDocument();
    const snapshots = loadCompass().snapshots;
    expect(snapshots).toHaveLength(2);
    expect(snapshots[0]?.date).toBe('2026-01-10');
    expect(snapshots[1]?.ratings['java-spring']).toBe(5);
    expect(screen.getAllByText(/^Rated \d{4}-\d{2}-\d{2}: SA \d+, EM \d+$/)).toHaveLength(2);
  });

  it('leans towards Engineering Manager for people-centred answers', async () => {
    renderAt('/practice/growth/compass');
    await userEvent.click(await screen.findByRole('button', { name: 'Start the compass' }));
    await rateAll(1, {});
    await answerAll('em');
    await userEvent.click(screen.getByRole('button', { name: 'See your result' }));
    expect(
      await screen.findByRole('heading', { name: 'You lean towards Engineering Manager' }),
    ).toBeInTheDocument();
  });

  it('has no input that is smaller than 44px tall in its class list', async () => {
    renderAt('/practice/growth/compass');
    await userEvent.click(await screen.findByRole('button', { name: 'Start the compass' }));
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio.className).toContain('min-h-[44px]');
    }
  });

  it('supports arrow keys inside a rating group', async () => {
    renderAt('/practice/growth/compass');
    await userEvent.click(await screen.findByRole('button', { name: 'Start the compass' }));
    const group = screen.getAllByRole('radiogroup')[0]!;
    const first = within(group).getAllByRole('radio')[0]!;
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(within(group).getByRole('radio', { name: '2 out of 5' })).toBeChecked();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(within(group).getByRole('radio', { name: '5 out of 5' })).toBeChecked();
  });

  it('works in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/growth/compass');
    expect(await screen.findByRole('heading', { name: 'La bàn nghề nghiệp' })).toBeInTheDocument();
    expect(screen.getByText('Tìm hướng đi của bạn')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Bắt đầu la bàn' }));
    expect(screen.getByText(/Phần 1\/5: Chiều sâu kỹ thuật/)).toBeInTheDocument();
    expect(screen.getByText('Cơ sở dữ liệu và mô hình hóa dữ liệu')).toBeInTheDocument();
    expect(screen.getAllByRole('radio', { name: '3 trên 5' }).length).toBeGreaterThan(0);

    for (let page = 0; page < GROUPS.length; page++) {
      await ratePage(3);
      await userEvent.click(screen.getByRole('button', { name: NEXT }));
    }
    expect(screen.getByText(/Phần 5\/5: Điều tiếp thêm năng lượng cho bạn/)).toBeInTheDocument();
    expect(
      screen.getByText('Bạn có một buổi chiều rảnh ở chỗ làm. Bạn thích làm gì hơn?'),
    ).toBeInTheDocument();
    for (const group of screen.getAllByRole('radiogroup')) {
      await userEvent.click(within(group).getAllByRole('radio')[0]!);
    }
    await userEvent.click(screen.getByRole('button', { name: 'Xem kết quả' }));

    expect(
      await screen.findByText('Mức độ sẵn sàng của bạn', { exact: false }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('progressbar', { name: 'Mức sẵn sàng: Kiến trúc sư giải pháp' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Đã chấm ngày \d{4}-\d{2}-\d{2}: SA \d+, EM \d+/)).toBeInTheDocument();
    expect(screen.getByText(/tấm gương chứ không phải phán quyết/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /^Học: / }).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'Làm lại la bàn' })).toBeInTheDocument();
  });
});
