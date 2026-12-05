import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguagePreference } from '@/i18n/core';
import { VI } from '@/i18n/vi';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { TEMPLATE_GROUPS, TEMPLATES, templateById } from '../domain/templates';

setupAppDatabase('growth-templates-ui-test');

beforeEach(() => localStorage.clear());
afterEach(() => {
  setLanguagePreference('en');
  vi.unstubAllGlobals();
});

const ADR = templateById('adr')!;
const countIn = (group: string) => TEMPLATES.filter((x) => x.group === group).length;

describe('Templates library', () => {
  it('lists every template under its group, with the count and a way back', async () => {
    renderAt('/practice/growth/templates');
    expect(await screen.findByRole('heading', { name: 'Templates', level: 1 })).toBeInTheDocument();
    for (const group of TEMPLATE_GROUPS) {
      expect(screen.getByRole('heading', { name: group, level: 2 })).toBeInTheDocument();
    }
    for (const x of TEMPLATES) {
      const row = screen.getByText(x.title).closest('a');
      expect(row, x.id).toHaveAttribute('href', `/practice/growth/templates/${x.id}`);
    }
    expect(screen.getByText(`${TEMPLATES.length} templates`)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Career Growth' })).toHaveAttribute(
      'href',
      '/practice/growth',
    );
  });

  it('filters by group with the chips and clears with All', async () => {
    renderAt('/practice/growth/templates');
    const filters = within(await screen.findByRole('group', { name: 'Filter by group' }));
    await userEvent.click(filters.getByRole('button', { name: 'Management' }));
    expect(filters.getByRole('button', { name: 'Management' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText(`${countIn('Management')} templates`)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Management', level: 2 })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Architecture', level: 2 })).toBeNull();
    expect(screen.getByText('1:1 agenda')).toBeInTheDocument();
    expect(screen.queryByText('Design doc / RFC')).toBeNull();

    await userEvent.click(filters.getByRole('button', { name: 'All' }));
    expect(screen.getByText(`${TEMPLATES.length} templates`)).toBeInTheDocument();
    expect(screen.getByText('Design doc / RFC')).toBeInTheDocument();
  });

  it('opens a template with when to use and the body in a labelled, focusable <pre>', async () => {
    renderAt('/practice/growth/templates');
    await userEvent.click(await screen.findByText(ADR.title));
    expect(await screen.findByRole('heading', { name: ADR.title, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(ADR.whenToUse)).toBeInTheDocument();
    const pre = screen.getByLabelText('Template text');
    expect(pre.tagName).toBe('PRE');
    expect(pre).toHaveAttribute('tabindex', '0');
    expect(pre.textContent).toBe(ADR.body);
    expect(screen.getByRole('link', { name: 'Back to Templates' })).toHaveAttribute(
      'href',
      '/practice/growth/templates',
    );
  });

  it('shows a message for an unknown template', async () => {
    renderAt('/practice/growth/templates/no-such-template');
    expect(await screen.findByText('Template not found')).toBeInTheDocument();
    expect(screen.getByText('This template does not exist.')).toBeInTheDocument();
  });

  it('copies the body to the clipboard and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    renderAt('/practice/growth/templates/adr');
    await userEvent.click(await screen.findByRole('button', { name: 'Copy' }));
    expect(writeText).toHaveBeenCalledWith(ADR.body);
    expect(await screen.findByText('Copied')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
  });

  it('says so when the clipboard refuses', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    renderAt('/practice/growth/templates/adr');
    await userEvent.click(await screen.findByRole('button', { name: 'Copy' }));
    expect(await screen.findByText('Could not copy, select the text instead')).toBeInTheDocument();
    expect(screen.queryByText('Copied')).toBeNull();
  });

  it('falls back gracefully when there is no clipboard at all', async () => {
    vi.stubGlobal('navigator', { ...navigator, clipboard: undefined });
    renderAt('/practice/growth/templates/adr');
    await userEvent.click(await screen.findByRole('button', { name: 'Copy' }));
    expect(await screen.findByText('Could not copy, select the text instead')).toBeInTheDocument();
  });

  it('keeps the copy button at least 44 px tall', async () => {
    renderAt('/practice/growth/templates/adr');
    const button = await screen.findByRole('button', { name: 'Copy' });
    expect(button.className).toContain('min-h-[44px]');
  });

  it('is in Vietnamese, and copies the Vietnamese body that is shown', async () => {
    setLanguagePreference('vi');
    renderAt('/practice/growth/templates');
    expect(
      await screen.findByRole('heading', { name: 'Mẫu tài liệu', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kiến trúc', level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Quản lý', level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Triển khai', level: 2 })).toBeInTheDocument();
    expect(screen.getByText(`${TEMPLATES.length} mẫu`)).toBeInTheDocument();

    const postmortem = templateById('postmortem')!;
    await userEvent.click(screen.getByText(VI[postmortem.title]!));
    const viBody = VI[postmortem.body]!;
    const pre = await screen.findByLabelText('Nội dung mẫu');
    expect(pre.textContent).toBe(viBody);
    expect(pre.textContent).not.toBe(postmortem.body);
    expect(screen.getByText(VI[postmortem.whenToUse]!)).toBeInTheDocument();

    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    await userEvent.click(screen.getByRole('button', { name: 'Sao chép' }));
    expect(writeText).toHaveBeenCalledWith(viBody);
    expect(await screen.findByText('Đã sao chép')).toBeInTheDocument();
  });
});
