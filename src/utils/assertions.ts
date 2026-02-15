import { expect, Page } from '@playwright/test';

export async function expectOnUrl(page: Page, pathPart: RegExp | string) {
  if (typeof pathPart === 'string') {
    await expect(page).toHaveURL(new RegExp(pathPart.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    return;
  }
  await expect(page).toHaveURL(pathPart);
}

export async function expectSuccessMessage(page: Page) {
  // Parabank uses various success patterns; keep broad but meaningful
  await expect(page.locator('#rightPanel')).toContainText(/success|complete|processed|created|submitted/i);
}
