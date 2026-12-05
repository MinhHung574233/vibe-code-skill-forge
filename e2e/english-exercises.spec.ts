import { expect, test } from '@playwright/test';
import { launchApp } from './helpers';

/** The English tests and skill exercises added with the larger vocabulary. */
test.beforeEach(async ({ page }) => {
  await launchApp(page);
});

test('the English home lists the tests and skills', async ({ page }) => {
  await page.goto('/#/practice/english');
  for (const name of ['English test', 'Grammar', 'Reading', 'Collocations', 'Odd one out']) {
    await expect(page.getByRole('link', { name: new RegExp(`^${name}`) })).toBeVisible();
  }
});

test('a grammar question explains its answer', async ({ page }) => {
  await page.goto('/#/practice/english/grammar/mixed');
  await expect(page.getByText('Question 1 of 10')).toBeVisible();
  await page.getByRole('group', { name: 'Answers' }).getByRole('button').first().click();
  await expect(page.getByRole('button', { name: 'Next question' })).toBeVisible();
  await expect(page.getByText(/^(Correct!|Not quite)/)).toBeVisible();
});

test('a reading text is shown with its question', async ({ page }) => {
  await page.goto('/#/practice/english/reading/standup-chat');
  await expect(page.getByRole('group', { name: 'Reading text' })).toBeVisible();
  await expect(page.getByText('Question 1 of 4')).toBeVisible();
});

test('the English test starts and shows a vocabulary question first', async ({ page }) => {
  await page.goto('/#/practice/english/test');
  await page.getByRole('link', { name: 'Start the test' }).click();
  await expect(page.getByText('Question 1 of 30')).toBeVisible();
});
