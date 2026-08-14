import { expect, test } from '@playwright/test';

/**
 * Public-route content verification: every public route renders its H1 with
 * the Bandung identity (no stale content, no broken routes).
 */
const ROUTES: { path: string; heading: string | RegExp }[] = [
  { path: '/', heading: /The Journey to Tomorrow/ },
  { path: '/schedule', heading: 'The day unfolds' },
  { path: '/venue', heading: 'Find your way here' },
  { path: '/privacy', heading: 'Your privacy, plainly' },
  { path: '/accessibility', heading: 'Welcoming everyone' },
  { path: '/offline', heading: "You're offline" },
  { path: '/rsvp', heading: 'Begin your private journey' },
  { path: '/admin', heading: 'Admin workspace' },
];

test('every public route renders its heading', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route.path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.heading, {
      timeout: 10_000,
    });
  }
});

test('public surfaces use the approved school name', async ({ page }) => {
  await page.goto('/');
  // Header brand carries the approved name.
  await expect(page.getByText('Lollypop Preschool Bandung').first()).toBeVisible();
  // Metadata title does too.
  await expect(page).toHaveTitle(/Lollypop Preschool Bandung/);
});
