import { expect, test } from '@playwright/test';

test('essential event content reads offline after first load', async ({ context, page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The Journey to Tomorrow/);

  // Let the service worker activate and finish precaching the app shell.
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    await new Promise((resolve) => setTimeout(resolve, 800));
    void registration;
  });

  // Go fully offline and reload — the shell must come back from cache.
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The Journey to Tomorrow/);

  await context.setOffline(false);
});
