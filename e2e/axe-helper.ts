import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

/** Run axe-core against the given page and return the full result. */
export async function runAxe(page: Page) {
  return new AxeBuilder({ page }).analyze();
}
