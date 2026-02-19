import { Page, Locator } from '@playwright/test';

export const byId = (page: Page, id: string): Locator => page.locator(`#${id}`);
export const byName = (page: Page, name: string): Locator => page.locator(`[name="${name}"]`);

// Useful when label exists and is properly linked
export const byLabel = (page: Page, label: RegExp | string): Locator => page.getByLabel(label);

// Safe click helper when element might be offscreen
export async function safeClick(locator: Locator) {
  try {
    await locator.waitFor({ state: 'attached', timeout: 2000 }).catch(() => {});
    await locator.waitFor({ state: 'visible', timeout: 2000 }).catch(() => {});
    await locator.scrollIntoViewIfNeeded({ timeout: 3000 });
    await locator.click();
  } catch (e) {
    // Fallback: attempt DOM scroll then click; finally force-click if needed
    try {
      await locator.evaluate((el: HTMLElement) => el.scrollIntoView({ block: 'center', inline: 'center' }));
      await locator.click();
    } catch {
      await locator.click({ force: true });
    }
  }
}
