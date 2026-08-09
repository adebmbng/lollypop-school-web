import { expect, test } from '@playwright/test';
import { runAxe } from './axe-helper';

test('public landing page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/The Journey to Tomorrow/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The Journey to Tomorrow/);
});

test('landing page has no serious or critical axe violations', async ({ page }) => {
  await page.goto('/');
  const results = await runAxe(page);
  const seriousOrCritical = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(seriousOrCritical).toEqual([]);
});
