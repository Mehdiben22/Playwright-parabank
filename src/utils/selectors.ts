import { Page, Locator } from '@playwright/test';

export const byId = (page: Page, id: string): Locator => page.locator(`#${id}`);
export const byName = (page: Page, name: string): Locator => page.locator(`[name="${name}"]`);

// Useful when label exists and is properly linked
export const byLabel = (page: Page, label: RegExp | string): Locator => page.getByLabel(label);

// Safe click helper when element might be offscreen
export async function safeClick(locator: Locator) {
  await locator.scrollIntoViewIfNeeded();
  await locator.click();
}
