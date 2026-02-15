import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async loginExpectError(username: string, password: string) {
    try {
      await this.login(username, password);
      throw new Error('Expected login to fail but it succeeded');
    } catch (e: any) {
      await expect(this.errorBox()).toBeVisible();
      const msg = (await this.errorBox().innerText().catch(() => '')).trim();
      await expect(msg.length).toBeGreaterThan(0);
    }
  }

  private loginPanel = () => this.page.locator('#loginPanel');

  private usernameInput = () => this.loginPanel().locator('input[name="username"]');
  private passwordInput = () => this.loginPanel().locator('input[name="password"]');
  private loginBtn = () => this.loginPanel().getByRole('button', { name: /^log in$/i });

  private errorBox = () => this.page.locator('.error');
  private logoutLink = () => this.page.getByRole('link', { name: /log out/i });

  async goto() {
    await this.page.goto('index.htm', { waitUntil: 'domcontentloaded' });
    await expect(this.loginPanel()).toBeVisible();
    await expect(this.usernameInput()).toBeVisible();
    await expect(this.passwordInput()).toBeVisible();
  }

  async login(username: string, password: string) {
    // Clear then fill to avoid accidental concatenation
    await this.usernameInput().fill('');
    await this.passwordInput().fill('');

    await this.usernameInput().fill(username);
    await expect(this.usernameInput()).toHaveValue(username);

    await this.passwordInput().fill(password);
    await expect(this.passwordInput()).toHaveValue(password);

    await this.loginBtn().click();

    const result = await Promise.race([
      this.logoutLink().waitFor({ state: 'visible', timeout: 15_000 }).then(() => 'SUCCESS'),
      this.errorBox().waitFor({ state: 'visible', timeout: 15_000 }).then(() => 'ERROR'),
    ]);

    if (result === 'ERROR') {
      const msg = (await this.errorBox().innerText().catch(() => '')).trim();
      throw new Error(`Login failed: ${msg || 'Unknown error'}`);
    }

    await expect(this.logoutLink()).toBeVisible();
  }
}
