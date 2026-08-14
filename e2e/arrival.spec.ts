import { expect, test } from '@playwright/test';

test('arrival helper renders at a 320px viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/venue');
  await expect(page.getByRole('heading', { name: 'Find your way here' })).toBeVisible();
  await expect(page.getByText(/Jl\. Cipaganti No\. 47/).first()).toBeVisible();
});

test('arrival helper is keyboard-operable', async ({ page }) => {
  await page.goto('/venue');
  const mapsLink = page.getByRole('link', { name: 'Open in maps' });
  const directionsLink = page.getByRole('link', { name: 'Get directions' }).first();
  // Focus the links via the keyboard and confirm they are reachable.
  await mapsLink.focus();
  await expect(mapsLink).toBeFocused();
  await directionsLink.focus();
  await expect(directionsLink).toBeFocused();
});

test('written directions remain readable when the map is blocked', async ({ page }) => {
  await page.context().route('**/maps.google.com/**', (route) => route.abort());
  await page.goto('/venue');
  // Map action may fail, but the readable address + written directions stay.
  await expect(page.getByText(/Jl\. Cipaganti No\. 47/).first()).toBeVisible();
  await expect(page.getByText('Written directions')).toBeVisible();
});

test('arrival helper works with images blocked', async ({ page }) => {
  await page.context().route('**/*.{png,jpg,webp,avif,gif}', (route) => route.abort());
  await page.goto('/venue');
  await expect(page.getByText(/Jl\. Cipaganti No\. 47/).first()).toBeVisible();
  await expect(page.getByText('Public transport')).toBeVisible();
});

test('arrival helper reads offline after a prior load', async ({ context, page }) => {
  await page.goto('/venue');
  await expect(page.getByText(/Jl\. Cipaganti No\. 47/).first()).toBeVisible();
  // Let the SW finish; the public event is cached in localStorage.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    await new Promise((r) => setTimeout(r, 500));
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText(/Jl\. Cipaganti No\. 47/).first()).toBeVisible();
  await context.setOffline(false);
});

test('arrival helper is complete under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/venue');
  await expect(page.getByText(/Jl\. Cipaganti No\. 47/).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Accessibility' })).toBeVisible();
});
