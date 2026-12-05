import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setLanguagePreference, viEntry } from '@/i18n/core';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { GLOSSARY, GLOSSARY_GROUPS } from '../domain/glossary';

setupAppDatabase('growth-glossary-ui-test');

beforeEach(() => localStorage.clear());
afterEach(() => setLanguagePreference('en'));

const PATH = '/practice/growth/glossary';
const term = (id: string) => GLOSSARY.find((t) => t.id === id)!;
const search = () => screen.getByRole('searchbox', { name: /^(Search|Tìm kiếm)$/ });
const rows = () =>
  screen.getAllByRole('button', { expanded: false }).filter((b) => b.hasAttribute('aria-expanded'));

describe('Glossary screen', () => {
  it('lists the terms with a count, a labelled search box and a way back', async () => {
    renderAt(PATH);
    expect(await screen.findByRole('heading', { name: 'Glossary' })).toBeInTheDocument();
    expect(search()).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Career Growth' })).toHaveAttribute(
      'href',
      '/practice/growth',
    );
    expect(screen.getByText(`${GLOSSARY.length} terms`)).toBeInTheDocument();
    // Only the first page is drawn, with a button for the rest.
    expect(rows()).toHaveLength(60);
    expect(
      screen.getByRole('button', { name: `Show ${Math.min(60, GLOSSARY.length - 60)} more terms` }),
    ).toBeInTheDocument();
  });

  it('shows the next page of terms on request', async () => {
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Glossary' });
    await userEvent.click(screen.getByRole('button', { name: /^Show \d+ more terms$/ }));
    expect(rows()).toHaveLength(120);
  });

  it('searches by English name', async () => {
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Glossary' });
    await userEvent.type(search(), 'saga');
    expect(screen.getByRole('button', { name: /^saga/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^monolith/ })).toBeNull();
    expect(screen.getByText('1 term')).toBeInTheDocument();
  });

  it('searches by Vietnamese name, with or without diacritics', async () => {
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Glossary' });
    await userEvent.type(search(), 'lũy đẳng');
    expect(screen.getByRole('button', { name: /^idempotency/ })).toBeInTheDocument();
    await userEvent.clear(search());
    await userEvent.type(search(), 'luy dang');
    expect(screen.getByRole('button', { name: /^idempotency/ })).toBeInTheDocument();
  });

  it('says so when nothing matches, and recovers when the search is cleared', async () => {
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Glossary' });
    await userEvent.type(search(), 'zzzzqx');
    expect(screen.getByText('No terms match your search.')).toBeInTheDocument();
    expect(screen.getByText('Try a different word, or choose All.')).toBeInTheDocument();
    await userEvent.clear(search());
    expect(screen.queryByText('No terms match your search.')).toBeNull();
    expect(rows().length).toBeGreaterThan(0);
  });

  it('filters by group, and All brings everything back', async () => {
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Glossary' });
    const groups = within(screen.getByRole('group', { name: 'Glossary groups' }));
    expect(groups.getAllByRole('button')).toHaveLength(GLOSSARY_GROUPS.length + 1);

    const security = groups.getByRole('button', { name: 'Security & compliance' });
    await userEvent.click(security);
    expect(security).toHaveAttribute('aria-pressed', 'true');
    const inGroup = GLOSSARY.filter((t) => t.group === 'security').length;
    expect(screen.getByText(`${inGroup} terms`)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^OAuth 2\.0/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^monolith/ })).toBeNull();

    // A search works inside the chosen group only.
    await userEvent.type(search(), 'saga');
    expect(screen.getByText('No terms match your search.')).toBeInTheDocument();

    await userEvent.clear(search());
    await userEvent.click(groups.getByRole('button', { name: 'All' }));
    expect(screen.getByText(`${GLOSSARY.length} terms`)).toBeInTheDocument();
  });

  it('expands a row to its definition, example and Vietnamese name, and collapses it again', async () => {
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Glossary' });
    await userEvent.type(search(), 'circuit breaker');
    const saga = term('circuit-breaker');
    const row = screen.getByRole('button', { name: /^circuit breaker/ });
    expect(row).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(saga.definition)).toBeNull();

    await userEvent.click(row);
    expect(row).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(saga.definition)).toBeInTheDocument();
    expect(screen.getByText(saga.example)).toBeInTheDocument();
    // The Vietnamese name is on the row and again in the opened details.
    expect(screen.getAllByText(saga.vi, { exact: false })).toHaveLength(2);
    // English UI: no Vietnamese sentence of the definition.
    expect(screen.queryByText(viEntry(saga.definition)!)).toBeNull();

    await userEvent.click(row);
    expect(row).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(saga.definition)).toBeNull();
  });
});

describe('Glossary screen in Vietnamese', () => {
  it('translates the screen, the group chips and the count', async () => {
    setLanguagePreference('vi');
    renderAt(PATH);
    expect(await screen.findByRole('heading', { name: 'Thuật ngữ' })).toBeInTheDocument();
    expect(search()).toBeInTheDocument();
    expect(screen.getByText(`${GLOSSARY.length} thuật ngữ`)).toBeInTheDocument();
    const groups = within(screen.getByRole('group', { name: 'Nhóm thuật ngữ' }));
    expect(groups.getByRole('button', { name: 'Bảo mật & tuân thủ' })).toBeInTheDocument();
    expect(groups.getByRole('button', { name: 'Tất cả' })).toBeInTheDocument();
  });

  it('shows the Vietnamese definition before the English one', async () => {
    setLanguagePreference('vi');
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Thuật ngữ' });
    await userEvent.type(search(), 'saga');
    const saga = term('saga');
    await userEvent.click(screen.getByRole('button', { name: /^saga/ }));

    const viDefinition = screen.getByText(viEntry(saga.definition)!);
    const enDefinition = screen.getByText(saga.definition);
    expect(viDefinition.compareDocumentPosition(enDefinition)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByText(viEntry(saga.example)!)).toBeInTheDocument();
    expect(screen.getByText('Bằng tiếng Anh')).toBeInTheDocument();
  });

  it('says nothing matches in Vietnamese', async () => {
    setLanguagePreference('vi');
    renderAt(PATH);
    await screen.findByRole('heading', { name: 'Thuật ngữ' });
    await userEvent.type(search(), 'zzzzqx');
    expect(
      screen.getByText('Không có thuật ngữ nào khớp với tìm kiếm của bạn.'),
    ).toBeInTheDocument();
  });
});
