import { test, expect } from '@playwright/test';
import { OpenNewAccountPage } from '../../pages/OpenNewAccountPage';
import { tags } from '../../utils/testTags';

test(`open new account ${tags.e2e}`, async ({ page }) => {
  const open = new OpenNewAccountPage(page);
  await open.goto();

  const newId = await open.openAccount('SAVINGS');
  expect(newId).toMatch(/^\d+$/);
});
