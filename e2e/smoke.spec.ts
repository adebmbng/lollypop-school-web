import { expect, test } from '@playwright/test';
import { runAxe } from './axe-helper';

test('public landing page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/lollypop-school-web/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('axe-core can analyze the landing page', async ({ page }) => {
  await page.goto('/');
  const results = await runAxe(page);
  // Wire-level check that axe executes and returns a normalized report.
  // Strict no-critical/no-serious assertions are added as real accessible
  // components replace the temporary scaffold in Phase 1.
  expect(Array.isArray(results.violations)).toBe(true);
  // eslint-disable-next-line no-console
  console.log(`axe violations on scaffold: ${results.violations.length}`);
});
