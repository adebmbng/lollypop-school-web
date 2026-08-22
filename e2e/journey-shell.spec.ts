import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { runAxe } from './axe-helper';

const mobileViewport = { width: 390, height: 844 };

function atlas(page: Page) {
  return page.getByRole('region', { name: 'Plan the day at a glance' });
}

test('desktop shell and atlas expose public destinations with an active route link', async ({
  page,
}) => {
  await page.goto('/');

  const header = page.getByRole('banner');
  const journeyAtlas = atlas(page);

  await expect(header.getByRole('navigation', { name: 'Primary' })).toBeVisible();
  await expect(header.getByRole('button', { name: 'Explore' })).toBeVisible();
  await expect(header.getByRole('link', { name: 'RSVP' })).toHaveAttribute('href', '/rsvp');
  await expect(header.getByRole('link', { name: 'Event' })).toHaveAttribute('aria-current', 'page');
  await expect(
    journeyAtlas.getByRole('heading', { name: 'Plan the day at a glance' }),
  ).toBeVisible();
  await expect(journeyAtlas.getByRole('link', { name: /Schedule/i })).toHaveAttribute(
    'href',
    '/schedule',
  );
  await expect(journeyAtlas.getByRole('link', { name: /Venue/i })).toHaveAttribute(
    'href',
    '/venue',
  );
  await expect(journeyAtlas.getByRole('link', { name: /RSVP/i })).toHaveAttribute('href', '/rsvp');
  await expect(journeyAtlas.getByRole('link')).toHaveCount(3);

  await header.getByRole('link', { name: 'Schedule' }).click();
  await expect(page).toHaveURL(/\/schedule$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The day unfolds');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Schedule' })).toHaveAttribute(
    'aria-current',
    'page',
  );
});

test('journey index hash links move the requested chapter below the sticky shell', async ({
  page,
}) => {
  await page.goto('/');

  await page
    .getByRole('navigation', { name: 'Journey chapters' })
    .getByRole('link', { name: /A tiny beginning/i })
    .click();

  await expect(page).toHaveURL(/\/#chapter-wonder$/);
  await expect(page.locator('#chapter-wonder')).toBeInViewport();
  await expect(page.locator('#chapter-wonder h3')).toHaveText('A tiny beginning');
});

test('Explore opens from the keyboard, filters destinations, and activates a route with Enter', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Explore' })).toBeVisible();

  await page.keyboard.press('Control+K');

  const dialog = page.getByRole('dialog', { name: 'Explore the journey' });
  const search = dialog.getByRole('textbox', { name: 'Search the journey' });
  await expect(dialog).toBeVisible();
  await expect(search).toBeFocused();

  await search.fill('venue');
  await expect(dialog.getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('option')).toHaveText(/Venue/);
  await search.press('Enter');

  await expect(page).toHaveURL(/\/venue$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Find your way here');
  await expect(page.locator('#main')).toBeFocused();
});

test('Explore keyboard activation of a chapter returns focus to the trigger and scrolls to the target', async ({
  page,
}) => {
  await page.goto('/');

  const explore = page.getByRole('button', { name: 'Explore' });
  await explore.click();

  const search = page.getByRole('textbox', { name: 'Search the journey' });
  await search.fill('wonder');
  await search.press('Enter');

  await expect(page).toHaveURL(/\/#chapter-wonder$/);
  await expect(page.locator('#chapter-wonder')).toBeInViewport();
  await expect(explore).toBeFocused();
});

test.describe('390px mobile shell', () => {
  test.use({ viewport: mobileViewport });

  test('menu disclosure exposes links, moves focus into the menu, and restores focus on Escape', async ({
    page,
  }) => {
    await page.goto('/');

    const menu = page.getByRole('button', { name: 'Menu' });
    const primaryNav = page.locator('#primary-nav');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(primaryNav).toBeHidden();

    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    await expect(
      page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Event' }),
    ).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(primaryNav).toBeHidden();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
  });
});

test('atlas remains text-first when all image requests are blocked', async ({ context, page }) => {
  await context.route('**/*', async (route) => {
    if (route.request().resourceType() === 'image') {
      await route.abort();
      return;
    }
    await route.continue();
  });

  await page.goto('/');

  const journeyAtlas = atlas(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The Journey to Tomorrow/);
  await expect(
    journeyAtlas.getByRole('heading', { name: 'Plan the day at a glance' }),
  ).toBeVisible();
  await expect(journeyAtlas.getByText(/Keep the practical stops close/i)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Five chapters, one path' })).toBeVisible();
});

test('chapter reveals begin hidden and settle into view when scrolled into the story', async ({
  page,
}) => {
  await page.goto('/');

  const reveal = page.locator('#chapter-wonder [class*="reveal"]').first();
  await expect(reveal).toBeAttached();
  await expect
    .poll(() =>
      reveal.evaluate((element) => ({
        opacity: getComputedStyle(element).opacity,
        isVisible: element.className.includes('isVisible'),
      })),
    )
    .toMatchObject({ opacity: '0', isVisible: false });

  const initialMotion = await reveal.evaluate((element) => {
    const style = getComputedStyle(element);
    return { transitionDuration: style.transitionDuration, transform: style.transform };
  });
  expect(Number.parseFloat(initialMotion.transitionDuration)).toBeGreaterThan(0.1);
  expect(initialMotion.transform).not.toBe('none');

  await page.locator('#chapter-wonder').scrollIntoViewIfNeeded();

  await expect
    .poll(() =>
      reveal.evaluate((element) => ({
        opacity: getComputedStyle(element).opacity,
        isVisible: element.className.includes('isVisible'),
      })),
    )
    .toMatchObject({ opacity: '1', isVisible: true });
});

test('practical route cards reveal into view instead of appearing as a static block', async ({
  page,
}) => {
  await page.goto('/');

  const plan = atlas(page);
  const reveal = plan.locator('[class*="reveal"]').first();
  await expect(reveal).toBeAttached();
  await expect
    .poll(() =>
      reveal.evaluate((element) => ({
        opacity: getComputedStyle(element).opacity,
        isVisible: element.className.includes('isVisible'),
      })),
    )
    .toMatchObject({ opacity: '0', isVisible: false });

  await plan.scrollIntoViewIfNeeded();

  await expect
    .poll(() =>
      reveal.evaluate((element) => ({
        opacity: getComputedStyle(element).opacity,
        isVisible: element.className.includes('isVisible'),
      })),
    )
    .toMatchObject({ opacity: '1', isVisible: true });
});

test('reduced motion keeps the shell and atlas immediately usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(atlas(page)).toBeVisible();

  const longRunningAnimations = await page
    .locator('header, [aria-labelledby="journey-atlas-heading"]')
    .evaluateAll((elements) =>
      elements
        .flatMap((element) => {
          const computed = getComputedStyle(element);
          return [computed.animationDuration, computed.transitionDuration]
            .flatMap((duration) => duration.split(','))
            .map((duration) => Number.parseFloat(duration));
        })
        .filter((duration) => duration > 0.1),
    );

  expect(longRunningAnimations).toEqual([]);

  const revealDelays = await page
    .locator('[aria-labelledby="journey-atlas-heading"] [class*="reveal"]')
    .evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).transitionDelay),
    );
  expect(revealDelays).toEqual(['0s', '0s', '0s']);
});

test('public landing route has no serious or critical axe violations', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  const results = await runAxe(page);
  const seriousOrCritical = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(seriousOrCritical).toEqual([]);
});
