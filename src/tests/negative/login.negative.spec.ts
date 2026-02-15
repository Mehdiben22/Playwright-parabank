import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPages';
import { tags } from '../../utils/testTags';
//this tell playwright to not use the token already connected
//to not naviguate to home page directly
test.use({ storageState: undefined }); // ✅ disable authenticated session for this file

test(`invalid login shows error ${tags.negative}`, async ({ page }) => {
  const login = new LoginPage(page);
  // Ensure no authenticated session remains (some envs may still provide cookies)
  await page.context().clearCookies();
  await login.goto();
  await login.loginExpectError('wrongUser', 'wrongPass');
});
