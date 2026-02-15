import { chromium, expect, FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { env } from './src/utils/env';
import { LoginPage } from './src/pages/LoginPages';

const STORAGE_PATH = path.resolve('storageStates/authenticated.json');

export default async function globalSetup(config: FullConfig) {
  fs.mkdirSync('storageStates', { recursive: true });

  const baseURL = (config.projects[0].use.baseURL as string) ?? env.baseUrl;

  // 1) If state exists -> validate it
  if (fs.existsSync(STORAGE_PATH)) {
    const browser = await chromium.launch();
    const context = await browser.newContext({ baseURL, storageState: STORAGE_PATH });
    const page = await context.newPage();

    await page.goto('overview.htm', { waitUntil: 'domcontentloaded' });

    const stillLoggedIn = await page
      .getByRole('link', { name: /log out/i })
      .isVisible()
      .catch(() => false);

    await browser.close();

    if (stillLoggedIn) return; // ✅ valid session, keep it

    // ❌ stale session -> recreate
    fs.unlinkSync(STORAGE_PATH);
  }

  // 2) Create fresh state
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();

  const login = new LoginPage(page);
  await login.goto();
  await login.login(env.username, env.password);

  await page.goto('overview.htm', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('link', { name: /log out/i })).toBeVisible();

  await context.storageState({ path: STORAGE_PATH });
  await browser.close();
}
