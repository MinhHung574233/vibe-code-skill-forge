import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { setLanguagePreference, viEntry } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { QUOTES, QUOTE_TAG_LABELS } from '../data/quotes';

setupAppDatabase('wisdom-ui-test');

afterEach(() => setLanguagePreference('en'));

describe('quote bank', () => {
  it('is large, with unique ids and a Vietnamese line for every quote', () => {
    expect(QUOTES.length).toBeGreaterThanOrEqual(500);
    expect(new Set(QUOTES.map((x) => x.id)).size).toBe(QUOTES.length);
    expect(new Set(QUOTES.map((x) => x.en.toLowerCase())).size).toBe(QUOTES.length);
    for (const x of QUOTES) expect(x.vi.length, x.id).toBeGreaterThan(3);
  });

  it('has a Vietnamese label for every theme', () => {
    setLanguagePreference('vi');
    for (const label of Object.values(QUOTE_TAG_LABELS)) {
      expect(viEntry(label), label).toBeDefined();
    }
  });
});

describe('Home thought card', () => {
  it('shows a thought in both languages, and a button gives a different one each time', async () => {
    renderAt('/');
    const card = await screen.findByRole('region', { name: 'Thought for today' });
    const seen = new Set<string>();
    const read = () => within(card).getByRole('figure').textContent ?? '';
    seen.add(read());
    for (let i = 0; i < 4; i++) {
      await userEvent.click(within(card).getByRole('button', { name: 'Another thought' }));
      seen.add(read());
    }
    expect(seen.size).toBe(5);
    expect(within(card).getByRole('link', { name: /^Browse \d+ thoughts$/ })).toHaveAttribute(
      'href',
      '/wisdom',
    );
  });

  it('is in Vietnamese when the language is Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt('/');
    const card = await screen.findByRole('region', { name: 'Điều đáng nghĩ hôm nay' });
    expect(within(card).getByRole('button', { name: 'Câu khác' })).toBeInTheDocument();
  });
});

describe('Thoughts screen', () => {
  it('filters by theme and shows more on request', async () => {
    renderAt('/wisdom');
    expect(await screen.findByRole('heading', { name: 'Thoughts', level: 1 })).toBeInTheDocument();
    expect(screen.getByText(`${QUOTES.length} thoughts`)).toBeInTheDocument();

    const humour = QUOTES.filter((x) => x.tag === 'humor').length;
    await userEvent.click(screen.getByRole('button', { name: 'Humour' }));
    expect(screen.getByText(`${humour} thoughts`)).toBeInTheDocument();
    expect(screen.getAllByRole('figure').length).toBe(Math.min(30, humour));
    if (humour > 30) {
      await userEvent.click(screen.getByRole('button', { name: 'Show more' }));
      expect(screen.getAllByRole('figure').length).toBe(Math.min(60, humour));
    }
  });

  it('the big button picks a thought from the chosen theme', async () => {
    renderAt('/wisdom');
    await userEvent.click(await screen.findByRole('button', { name: 'Proverbs' }));
    await userEvent.click(screen.getByRole('button', { name: 'Another thought' }));
    const shown = screen.getAllByRole('figure')[0]?.textContent ?? '';
    expect(shown).toContain('Proverbs');
  });
});
