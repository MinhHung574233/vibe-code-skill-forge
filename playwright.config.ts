import { defineConfig } from '@playwright/test';

/**
 * E2E smoke tests run against the production build served by `vite preview`.
 *
 * Projects:
 *  - edge-mobile: installed Microsoft Edge (Chromium) with an iPhone-sized touch viewport.
 *    Needs no browser download; used for offline / service-worker behaviour.
 *  - webkit-iphone (opt-in, `E2E_WEBKIT=1`): Playwright WebKit with an iPhone profile, the
 *    closest automated proxy for iOS Safari. Requires `npx playwright install webkit`.
 *
 * Neither replaces the real-iPhone checklist in docs/IOS_PWA.md.
 */
const useWebkit = process.env.E2E_WEBKIT === '1';
/** Set E2E_BASE_URL to run the same tests against a deployed site instead of a local build. */
const remoteBaseUrl = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: false,
  // Against the deployed site the precache (~1.7 MB, 80 files) takes a while to download.
  timeout: remoteBaseUrl ? 90_000 : 30_000,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: remoteBaseUrl ?? 'http://localhost:4173', trace: 'retain-on-failure' },
  ...(remoteBaseUrl
    ? {}
    : {
        webServer: {
          command: 'npm run preview -- --port 4173 --strictPort',
          url: 'http://localhost:4173',
          reuseExistingServer: false,
          timeout: 60_000,
        },
      }),
  projects: useWebkit
    ? [
        {
          name: 'webkit-iphone',
          use: {
            browserName: 'webkit',
            viewport: { width: 390, height: 844 },
            isMobile: true,
            hasTouch: true,
          },
        },
      ]
    : [
        {
          name: 'edge-mobile',
          use: {
            browserName: 'chromium',
            channel: 'msedge',
            viewport: { width: 390, height: 844 },
            isMobile: true,
            hasTouch: true,
          },
        },
      ],
});
