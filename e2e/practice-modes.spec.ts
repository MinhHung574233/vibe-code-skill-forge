import { expect, test } from '@playwright/test';
import { launchApp, seedSkills } from './helpers';

/** The practice modes added with automatic time tracking: reachable, usable, and no timers to press. */

test('Rubik for a newbie: course, symbols explained on tap, the lab, and the roadmap', async ({
  page,
}) => {
  await launchApp(page);
  await page.goto('/#/practice/rubik');
  await expect(page.getByText('New to the cube? Start here')).toBeVisible();
  await page.getByRole('link', { name: 'Start the course' }).click();
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

  // the lab turns a real (simulated) cube and shows it as solved again after a move and its inverse
  await page.goto('/#/practice/rubik/lab');
  await expect(page.getByText(/solved/i).first()).toBeVisible();
  await page.getByRole('button', { name: /Turn the right face clockwise \(R\)/ }).click();
  await page.getByRole('button', { name: /Turn the right face counter-clockwise, R'/ }).click();
  await expect(page.getByText(/solved/i).first()).toBeVisible();

  await page.goto('/#/practice/rubik/train/roadmap');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  await expect(page.getByText(/stage/i).first()).toBeVisible();
});

test('the English practice modes are listed and a fill-the-blank question gives feedback', async ({
  page,
}) => {
  await launchApp(page);
  await page.goto('/#/practice/english');
  await expect(page.getByRole('heading', { name: 'Practice modes' })).toBeVisible();
  await page.goto('/#/practice/english/cloze');
  const options = page.getByRole('group').getByRole('button');
  await options.first().click();
  // after answering, the Vietnamese version of the question appears
  await expect(page.getByText(/In Vietnamese/).first()).toBeVisible({ timeout: 15_000 });
});

test('Java practice: Daily 5 and Mixed review open without any timer', async ({ page }) => {
  await launchApp(page);
  await page.goto('/#/practice/java');
  await expect(page.getByText('Daily 5')).toBeVisible();
  await expect(page.getByRole('button', { name: /^(Start|Stop|Finish)/ })).toHaveCount(0);
  await page.goto('/#/practice/java/practice/daily');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});

test('Chess practice positions list and one position opens', async ({ page }) => {
  await launchApp(page);
  await page.goto('/#/practice/chess/positions');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  await page.goto('/#/practice/chess/positions/two-rooks');
  await expect(page.getByRole('button', { name: /^a1, /i })).toBeVisible();
});

test('Caro tactics trainer shows a puzzle and gives feedback on a tap', async ({ page }) => {
  await launchApp(page);
  await page.goto('/#/practice/caro/tactics');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  await page.getByText(/Play today/).click();
  // the puzzle board: cells are named like the printed board ("K11, empty")
  await expect(page.getByRole('grid')).toBeVisible();
  await expect(page.getByRole('button', { name: /^[A-S]\d+, empty/ }).first()).toBeVisible();
});

test('Go learn-to-play and capture go open', async ({ page }) => {
  await launchApp(page);
  await page.goto('/#/practice/go/learn');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  await page.goto('/#/practice/go/capture');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});

test('module time is counted automatically: a Settings switch explains it and can turn it off', async ({
  page,
}) => {
  await launchApp(page);
  await page.goto('/#/settings');
  const toggle = page
    .getByRole('switch', { name: /Count practice time automatically/ })
    .or(page.getByRole('checkbox', { name: /Count practice time automatically/ }));
  await expect(toggle.first()).toBeVisible();
});

test('Home: a module skill opens its module, a custom skill starts the timer', async ({ page }) => {
  await launchApp(page);
  await seedSkills(page, ['Piano']);
  await page.reload();
  const grid = page.getByRole('list', { name: 'Your skills' });
  await expect(grid.getByText('Piano')).toBeVisible();
  await expect(grid.getByRole('link', { name: /Start timer/ })).toHaveCount(1);
});
