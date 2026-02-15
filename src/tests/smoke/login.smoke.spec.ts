import { test, expect } from '@playwright/test';
import { tags } from '../../utils/testTags';

test(`accounts overview visible ${tags.smoke}`, async ({ page }) => {
  await page.goto('overview.htm', { waitUntil: 'domcontentloaded' });

  // Hard proof we are authenticated (best signal on Parabank)
  await expect(page.getByRole('link', { name: /log out/i })).toBeVisible();

  // Page-specific proof (matches the real DOM)
  await expect(page.locator('#showOverview')).toBeVisible();
  await expect(page.locator('#showOverview')).toContainText(/Accounts Overview/i);
});
