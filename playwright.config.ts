
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
import { env } from './src/utils/env';

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  timeout: 30_000,
  expect: { timeout: 10_000 },

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: env.baseUrl,
    actionTimeout: 10_000,

    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',

    // ✅ Use cached login session for all tests
    storageState: 'storageStates/authenticated.json',
  },

 projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  // keep firefox for regression if you want
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
],

  globalSetup: require.resolve('./global.setup'),
});
