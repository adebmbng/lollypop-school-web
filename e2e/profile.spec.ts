import { expect, test } from '@playwright/test';

const TOKEN = 'Ab12_cdefGhij_klmn';

test('graduate profile renders story with placeholder and timeline', async ({ page }) => {
  await page.goto(`/g/${TOKEN}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Maya');
  await expect(page.getByRole('heading', { name: 'When I first arrived' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'A dream for tomorrow' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Their journey' })).toBeVisible();
  // The page is noindexed (token-gated content).
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
});

test('invalid profile shows a kind recovery state', async ({ page }) => {
  await page.goto('/g/short');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'We could not find this profile',
  );
});

test('scanner page offers manual code entry', async ({ page }) => {
  await page.goto('/scan');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("Open a graduate's story");
  await page.getByLabel('Profile code').fill(TOKEN);
  await page.getByRole('button', { name: 'Open story' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Maya');
});
