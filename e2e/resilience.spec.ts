import { expect, test } from '@playwright/test';

test('page renders structurally with images blocked', async ({ context, page }) => {
  await context.route('**/*.{png,jpg,webp,avif,gif}', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The Journey to Tomorrow/);
  // Content must not depend on images loading.
  await expect(page.getByText('Friday, June 12, 2026').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Five chapters, one path' })).toBeVisible();
});

test('respects reduced-motion: content visible and no long-running animations', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  // The journey H1 is present immediately (reveals must not hide content).
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => document.fonts?.ready.then(() => ({ ok: true })));
  // No element should be running an animation longer than ~0.1s.
  const longAnimations = await page.evaluate(
    () =>
      Array.from(document.querySelectorAll('*')).filter((el) => {
        const computed = getComputedStyle(el);
        const duration = parseFloat(computed.animationDuration || '0');
        return duration > 0.1;
      }).length,
  );
  expect(longAnimations).toBe(0);
});

test('slow network still renders the shell', async ({ page }) => {
  await page.context().route('**/*', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await route.continue();
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The Journey to Tomorrow/);
});
