import { test } from '@playwright/test';
import { tags } from '../../utils/testTags';
import { AccountsOverviewPage } from '../../pages/AccountsOverviewPage';

test(`accounts overview visible ${tags.smoke}`, async ({ page }) => {
  const overview = new AccountsOverviewPage(page);

  console.log('Final URL:', page.url());
  console.log('Page title:', await page.title());
  await overview.goto();
  await overview.assertOnPage();
});
