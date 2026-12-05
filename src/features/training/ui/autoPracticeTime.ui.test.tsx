import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isAutoSessionId } from '@/core/training/activeTime';
import { getDb } from '@/db/boot';
import { useSetting } from '@/features/settings/ui/useSettings';
import { renderAt, setupAppDatabase } from '@/test/appHarness';
import { setLanguagePreference } from '@/i18n/core';
import { DexieSettingsRepository } from '@/features/settings/data/dexieSettingsRepository';
import { systemClock } from '@/core/time/clock';
import { loadAutoDrafts } from '../data/autoTime';
import { SessionList } from './SessionList';
import { AUTO_TIME_TICK_MS, useAutoPracticeTime } from './useAutoPracticeTime';

setupAppDatabase('auto-time-ui-test');

const SEC = 1000;
const T0 = new Date(2026, 10, 25, 10, 0, 0).getTime();

/** Only the clock and the interval are faked: IndexedDB and React keep their real timers. */
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
  vi.setSystemTime(T0);
});
afterEach(() => {
  vi.useRealTimers();
  setLanguagePreference('en');
});

/**
 * Like testing-library's waitFor, but polls with the real setTimeout (waitFor relies on
 * setInterval, which these tests fake to drive the hook's tick).
 */
async function eventually(check: () => void | Promise<void>, timeoutMs = 5000) {
  const deadline = performance.now() + timeoutMs;
  for (;;) {
    try {
      await check();
      return;
    } catch (error) {
      if (performance.now() > deadline) throw error;
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  }
}

function Probe() {
  useAutoPracticeTime();
  const enabled = useSetting('autoPracticeTime');
  return <p data-testid="enabled">{String(enabled)}</p>;
}

function mount(path: string) {
  const router = createMemoryRouter([{ path: '*', element: <Probe /> }], {
    initialEntries: [path],
  });
  const view = render(<RouterProvider router={router} />);
  return { router, view };
}

/** Waits until the setting has loaded and the tracker has started listening. */
async function ready(value = 'true') {
  await eventually(() => expect(screen.getByTestId('enabled')).toHaveTextContent(value));
  await act(async () => {
    await Promise.resolve();
  });
}

/** A learner using the screen: one touch every 20 s for `seconds`. */
function use(seconds: number) {
  for (let i = 0; i < seconds / 20; i += 1) {
    act(() => {
      vi.advanceTimersByTime(20 * SEC);
      document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });
  }
}

const setVisibility = (state: 'visible' | 'hidden') => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
  act(() => {
    document.dispatchEvent(new Event('visibilitychange'));
  });
};
afterEach(() => setVisibility('visible'));

const sessions = () => getDb().sessions.toArray();
const settle = () => act(async () => new Promise((r) => setTimeout(r, 30)));

describe('automatic practice time (hook)', () => {
  it('records a session when the learner leaves the module, with nothing pressed', async () => {
    const { router } = mount('/practice/chess/play');
    await ready();
    use(180);
    await act(async () => {
      await router.navigate('/practice');
    });
    await eventually(async () => expect(await sessions()).toHaveLength(1));
    const [session] = await sessions();
    expect(session).toMatchObject({
      moduleId: 'chess',
      activityType: 'practice_session',
      source: 'timer',
      durationSec: 180,
    });
    expect(isAutoSessionId(session!.id)).toBe(true);
  });

  it('attributes time to the module being shown, switching on navigation', async () => {
    const { router } = mount('/practice/go');
    await ready();
    use(120);
    await act(async () => {
      await router.navigate('/practice/java');
    });
    use(120);
    await act(async () => {
      await router.navigate('/skills');
    });
    await eventually(async () => expect(await sessions()).toHaveLength(2));
    const got = (await sessions()).map((s) => [s.moduleId, s.durationSec]).sort();
    expect(got).toEqual([
      ['go', 120],
      ['java', 120],
    ]);
  });

  it('counts nothing outside the modules, including the timer screen', async () => {
    const { router } = mount('/practice/session');
    await ready();
    use(180);
    await act(async () => {
      await router.navigate('/');
    });
    use(180);
    await settle();
    expect(await sessions()).toHaveLength(0);
    expect(await loadAutoDrafts(getDb())).toEqual([]);
  });

  it('counts nothing while the app is hidden', async () => {
    const { router } = mount('/practice/rubik');
    await ready();
    use(60);
    setVisibility('hidden');
    act(() => {
      vi.advanceTimersByTime(2 * 60 * 60_000); // two hours in the background
    });
    document.dispatchEvent(new Event('pointerdown')); // ignored while hidden
    setVisibility('visible');
    use(60);
    await act(async () => {
      await router.navigate('/practice');
    });
    await eventually(async () => expect(await sessions()).toHaveLength(1));
    // 2 minutes of use; the two hours away and the tail of the first stretch are not counted.
    expect((await sessions())[0]?.durationSec).toBe(120);
  });

  it('caps an app left open at one minute per interaction', async () => {
    const { router } = mount('/practice/tools');
    await ready();
    use(20);
    act(() => {
      vi.advanceTimersByTime(3 * 60 * 60_000); // forgotten for three hours
    });
    await act(async () => {
      await router.navigate('/practice');
    });
    await eventually(async () => expect(await sessions()).toHaveLength(1));
    expect((await sessions())[0]?.durationSec).toBe(80); // 20 s + one minute of tail
  });

  it('saves its draft on the tick and on pagehide, and restores it after a reload', async () => {
    const first = mount('/practice/chess');
    await ready();
    use(40);
    act(() => {
      vi.advanceTimersByTime(AUTO_TIME_TICK_MS);
    });
    await eventually(async () => expect(await loadAutoDrafts(getDb())).toHaveLength(1));
    act(() => {
      window.dispatchEvent(new Event('pagehide'));
    });
    first.view.unmount(); // the page is gone
    cleanup();

    act(() => {
      vi.advanceTimersByTime(5 * SEC);
    });
    const second = mount('/practice/chess');
    await ready();
    expect((await loadAutoDrafts(getDb()))[0]?.spans.length).toBeGreaterThan(0);
    expect(await sessions()).toHaveLength(0); // restored, still under a minute
    use(40);
    await act(async () => {
      await second.router.navigate('/practice');
    });
    await eventually(async () => expect(await sessions()).toHaveLength(1));
    expect((await sessions())[0]?.durationSec).toBeGreaterThanOrEqual(60);
  });

  it('records nothing when the setting is off', async () => {
    await new DexieSettingsRepository(getDb(), systemClock).set('autoPracticeTime', false);
    const { router } = mount('/practice/chess');
    await ready('false');
    use(300);
    await act(async () => {
      await router.navigate('/practice');
    });
    await settle();
    expect(await sessions()).toHaveLength(0);
    expect(await loadAutoDrafts(getDb())).toEqual([]);
  });

  it('turning it off mid-session throws the pending time away', async () => {
    const { router } = mount('/practice/chess');
    await ready();
    use(40);
    act(() => {
      vi.advanceTimersByTime(AUTO_TIME_TICK_MS);
    });
    await eventually(async () => expect(await loadAutoDrafts(getDb())).toHaveLength(1));
    await new DexieSettingsRepository(getDb(), systemClock).set('autoPracticeTime', false);
    await ready('false');
    await eventually(async () => expect(await loadAutoDrafts(getDb())).toEqual([]));
    use(120);
    await act(async () => {
      await router.navigate('/practice');
    });
    await settle();
    expect(await sessions()).toHaveLength(0);
  });
});

describe('automatic practice time (screens)', () => {
  it('Settings has the toggle, on by default, that stores the choice', async () => {
    vi.useRealTimers();
    renderAt('/settings');
    const toggle = await screen.findByRole('switch', { name: 'Count practice time automatically' });
    await waitFor(() => expect(toggle).toBeChecked());
    expect(screen.getByText(/nothing leaves this device/)).toBeInTheDocument();
    await userEvent.click(toggle);
    await eventually(async () =>
      expect((await getDb().settings.get('autoPracticeTime'))?.value).toBe(false),
    );
    await waitFor(() => expect(toggle).not.toBeChecked());
  });

  it('Settings is in Vietnamese too', async () => {
    vi.useRealTimers();
    setLanguagePreference('vi');
    renderAt('/settings');
    expect(
      await screen.findByRole('switch', { name: 'Tự động tính thời gian luyện tập' }),
    ).toBeInTheDocument();
  });

  it('the Practice hub says time in a module is counted automatically', async () => {
    vi.useRealTimers();
    renderAt('/practice');
    expect(
      await screen.findByText('Time you spend practising in a module is counted automatically.'),
    ).toBeInTheDocument();
  });

  it('session lists label automatic sessions', () => {
    vi.useRealTimers();
    const base = {
      moduleId: 'chess',
      activityType: 'practice_session',
      startedAt: 1,
      endedAt: 2,
      durationSec: 600,
      localDate: '2026-11-25',
    };
    render(
      <SessionList
        today="2026-11-25"
        skillNames={new Map()}
        sessions={[
          { ...base, id: 'auto-chess-2026-11-25-1', source: 'timer' },
          { ...base, id: 'manual-1', source: 'manual' },
          { ...base, id: 'plain-1', source: 'timer' },
        ]}
      />,
    );
    expect(screen.getAllByText('Counted automatically')).toHaveLength(1);
    expect(screen.getAllByText('Logged')).toHaveLength(1);
  });
});
