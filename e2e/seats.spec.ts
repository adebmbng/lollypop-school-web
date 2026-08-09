import { expect, test } from '@playwright/test';
import { resetFixtureState } from './helpers';

const TOKEN = 'Ab12_cdefGhij_klmn';

test.beforeEach(async () => {
  await resetFixtureState();
});

test('seat map renders with legend and accessible list', async ({ page }) => {
  await page.goto(`/i/${TOKEN}/seats`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Meadow Hill Community Hall');
  await expect(page.getByLabel('Seat legend')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Seat list' })).toBeVisible();
});

test('selecting a seat and holding it works after accepting RSVP', async ({ page }) => {
  // Accept the RSVP first (the real path to seats).
  await page.goto(`/i/${TOKEN}`);
  await page.getByRole('button', { name: 'Skip animation' }).click();
  await page.getByRole('link', { name: 'RSVP now' }).first().click();
  await page.getByLabel(/Yes, we/).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Maya').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Submit response' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See you there!');

  // Continue to seats.
  await page.getByRole('link', { name: 'Choose your seats' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Meadow Hill Community Hall');
  const seatButton = page.getByRole('button', { name: /^A2/ }).first();
  await seatButton.click();
  await page.getByRole('button', { name: 'Hold selected seats' }).click();
  await expect(page.getByText(/Seats held for/)).toBeVisible();
  await page.getByRole('button', { name: 'Confirm seats' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See you there!');
});
