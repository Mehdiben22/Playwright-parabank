import { Page, expect, Locator } from '@playwright/test';

export class AccountsOverviewPage {
  constructor(private page: Page) {}

  private logoutLink = () => this.page.getByRole('link', { name: /log out/i });
  private showOverview = () => this.page.locator('#showOverview');
  private accountTable = () => this.page.locator('#accountTable');
  private accountRows = () => this.accountTable().locator('tbody tr');

  async goto() {
    await this.page.goto('overview.htm', { waitUntil: 'domcontentloaded' });
    await this.assertOnPage();
  }

  async assertOnPage() {
    await expect(this.logoutLink()).toBeVisible(); // proves authenticated
    await expect(this.showOverview()).toBeVisible();
    await expect(this.showOverview()).toContainText(/Accounts Overview/i);
  }

  async openAccountByRow(rowIndex: number) {
    await expect(this.accountRows().nth(rowIndex)).toBeVisible();
    const link = this.accountRows().nth(rowIndex).locator('a');
    await link.click();
  }

  async openFirstAccount() {
    await this.openAccountByRow(0);
  }

  async getAccountsCount(): Promise<number> {
    return await this.accountRows().count();
  }
}
