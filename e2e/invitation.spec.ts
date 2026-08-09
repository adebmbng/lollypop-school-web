import { expect, test } from '@playwright/test';
import { resetFixtureState } from './helpers';

const TOKEN = 'Ab12_cdefGhij_klmn';

test.beforeEach(async () => {
  await resetFixtureState();
});

test('invitation opens, RSVP steps complete, and confirms', async ({ page }) => {
  await page.goto(`/i/${TOKEN}`);
  // Open the envelope (skip animation path).
  await page.getByRole('button', { name: 'Skip animation' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Maya and Leo');
  await page.getByRole('link', { name: 'RSVP now' }).first().click();

  // Step 1: attending
  await page.getByLabel(/Yes, we/).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  // Step 2: guests
  await page.getByLabel('Maya').check();
  await page.getByRole('button', { name: 'Continue' }).click();

  // Step 3: details
  await page.getByRole('button', { name: 'Continue' }).click();

  // Step 4: review + submit
  await page.getByRole('button', { name: 'Submit response' }).click();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See you there!');
});

test('invitation opening animation has a resolved duration', async ({ page }) => {
  await page.goto(`/i/${TOKEN}`);
  await page.getByRole('button', { name: 'Open invitation' }).click();

  const animation = await page.locator('article').evaluate((element) => {
    const style = getComputedStyle(element);
    return { name: style.animationName, duration: Number.parseFloat(style.animationDuration) };
  });

  expect(animation.name).toContain('cardRise');
  expect(animation.duration).toBeGreaterThan(0.5);
});

test('invalid invitation shows a kind recovery state', async ({ page }) => {
  await page.goto('/i/short');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'We could not find this invitation',
  );
});
