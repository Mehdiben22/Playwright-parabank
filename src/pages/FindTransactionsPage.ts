import { Page, expect } from '@playwright/test';
import { byId, safeClick } from '../utils/selectors';

export class FindTransactionsPage {
  constructor(private page: Page) {}

  private logoutLink = () => this.page.getByRole('link', { name: /log out/i });
  private rightPanel = () => byId(this.page, 'rightPanel');

  private accountSelect = () => byId(this.page, 'accountId');

  // ✅ Use IDs directly (much more stable)
  private amountInput = () => byId(this.page, 'amount');
  private findByAmountBtn = () => byId(this.page, 'findByAmount');

  private resultsTable = () => byId(this.page, 'transactionTable');

  async goto() {
    await this.page.goto('findtrans.htm', { waitUntil: 'domcontentloaded' });
    await this.assertOnPage();
  }

  async assertOnPage() {
    await expect(this.logoutLink()).toBeVisible();
    await expect(this.rightPanel()).toContainText(/Find Transactions/i);
    await expect(this.accountSelect()).toBeVisible();
  }

  async selectAccount(accountId: string) {
    if (!accountId) {
      throw new Error(`selectAccount() received empty accountId.`);
    }

    await expect(this.accountSelect()).toBeVisible();
    await this.accountSelect().selectOption({ value: accountId });
  }

  async findByAmount(amount: string) {
    await expect(this.amountInput()).toBeVisible();
    await this.amountInput().fill(amount);

    await this.findByAmountBtn().scrollIntoViewIfNeeded();
    await safeClick(this.findByAmountBtn());

    // wait for results OR no-results message
    await Promise.race([
      this.resultsTable().waitFor({ state: 'visible', timeout: 10_000 }),
      this.rightPanel().locator('text=/No transactions found/i').waitFor({ state: 'visible', timeout: 10_000 }),
    ]).catch(() => {});
  }

  async expectAtLeastOneResult() {
    await expect(this.resultsTable()).toBeVisible({ timeout: 10_000 });
    await expect(this.resultsTable().locator('tbody tr').first()).toBeVisible();
  }

  async hasNoResults() {
    return this.rightPanel()
      .locator('text=/No transactions found/i')
      .isVisible()
      .catch(() => false);
  }
}