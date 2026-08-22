import { expect, test } from '@playwright/test';

test('home hero keeps the optional Three.js layer full bleed', async ({ page }) => {
  await page.goto('/');

  const geometry = await page.getByTestId('journey-three-scene').evaluate((scene) => {
    const host = scene.closest('[aria-labelledby="hero-title"]');
    const sceneRect = scene.getBoundingClientRect();
    const heroRect = host?.getBoundingClientRect();

    return {
      heightRatio: sceneRect.height / (heroRect?.height ?? 1),
      position: getComputedStyle(scene).position,
      widthRatio: sceneRect.width / (heroRect?.width ?? 1),
    };
  });

  expect(geometry.position).toBe('absolute');
  expect(geometry.widthRatio).toBeGreaterThan(0.98);
  expect(geometry.heightRatio).toBeGreaterThan(0.98);
});

test('Studio exposes the public scene catalog, live preview, and command search', async ({
  page,
}) => {
  await page.goto('/studio');

  await expect(page.getByRole('heading', { name: 'Browse the journey in motion' })).toBeVisible();
  await expect(page.locator('[data-studio-card]')).toHaveCount(10);
  await expect(page.getByTestId('journey-three-scene')).toHaveAccessibleName(
    /Wonder live Three\.js preview/,
  );
  await expect(page.getByRole('slider', { name: 'Motion speed' })).toBeVisible();

  await page.getByTestId('studio-search-trigger').click();
  const dialog = page.getByRole('dialog', { name: 'Find a moment in the journey' });
  const search = dialog.getByRole('searchbox', { name: 'Search scenes and tools' });
  await expect(search).toBeFocused();
  await search.fill('QR');
  await expect(dialog.getByRole('option')).toHaveCount(1);
  await search.press('Enter');

  await expect(page.getByRole('heading', { level: 2, name: 'Scan' })).toBeVisible();
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('Studio mobile rail and reduced-motion fallback remain usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/studio');

  const menu = page.getByRole('button', { name: 'Open Studio menu' });
  await menu.click();
  await expect(page.getByRole('button', { name: 'Close Studio menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Close Studio menu' }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');

  await expect(page.getByRole('heading', { name: 'Browse the journey in motion' })).toBeVisible();
  await expect(page.locator('[data-journey-scene-state="fallback"]')).toHaveCount(1);
  await expect(page.locator('canvas')).toHaveCount(0);
});
