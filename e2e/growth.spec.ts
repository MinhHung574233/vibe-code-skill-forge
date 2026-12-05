import { expect, test } from '@playwright/test';
import { launchApp } from './helpers';

/** Career Growth (solution architect and management paths) and the daily thoughts. */
test.beforeEach(async ({ page }) => {
  await launchApp(page);
});

test('Home shows a thought and a button for another one', async ({ page }) => {
  await page.goto('/#/');
  const card = page.getByRole('region', { name: 'Thought for today' });
  await expect(card).toBeVisible();
  const first = await card.getByRole('figure').innerText();
  let changed = false;
  for (let i = 0; i < 3 && !changed; i++) {
    await card.getByRole('button', { name: 'Another thought' }).click();
    changed = (await card.getByRole('figure').innerText()) !== first;
  }
  expect(changed).toBe(true);
});

test('the Thoughts screen filters by theme', async ({ page }) => {
  await page.goto('/#/wisdom');
  await page.getByRole('button', { name: 'Proverbs' }).click();
  await expect(page.getByText(/^\d+ thoughts$/)).toBeVisible();
});

test('Career Growth lists its paths and its toolbox', async ({ page }) => {
  await page.goto('/#/practice/growth');
  await expect(page.getByRole('heading', { name: 'Career Growth', level: 1 })).toBeVisible();
  for (const name of ['Career compass', 'Glossary', 'Interview questions', 'Templates']) {
    await expect(page.getByRole('link', { name: new RegExp(`^${name}`) })).toBeVisible();
  }
  await expect(page.getByText('The architect mindset')).toBeVisible();
  await expect(page.getByText('From engineer to lead')).toBeVisible();
});

test('the glossary can be searched', async ({ page }) => {
  await page.goto('/#/practice/growth/glossary');
  await page.getByRole('searchbox').fill('idempot');
  await expect(page.getByRole('button', { name: /idempotency|idempotent/i }).first()).toBeVisible();
});

test('a template can be opened', async ({ page }) => {
  await page.goto('/#/practice/growth/templates/adr');
  await expect(page.getByRole('button', { name: 'Copy' })).toBeVisible();
});

test('Career Growth and the thoughts work offline', async ({ page, context }) => {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await context.setOffline(true);
  await page.goto('/#/practice/growth');
  await expect(page.getByRole('heading', { name: 'Career Growth', level: 1 })).toBeVisible();
  await page.goto('/#/practice/growth/compass');
  await expect(page.getByRole('heading', { name: 'Career compass', level: 1 })).toBeVisible();
  await page.goto('/#/wisdom');
  await expect(page.getByRole('heading', { name: 'Thoughts', level: 1 })).toBeVisible();
});
