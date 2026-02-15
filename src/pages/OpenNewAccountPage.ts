import { Page, expect } from '@playwright/test';
import { byId, safeClick } from '../utils/selectors';

export class OpenNewAccountPage {
  constructor(private page: Page) {}

  private logoutLink = () => this.page.getByRole('link', { name: /log out/i });

  private accountType = () => byId(this.page, 'type'); // select#type
  private fromAccount = () => byId(this.page, 'fromAccountId'); // select#fromAccountId
  private openBtn = () => this.page.getByRole('button', { name: /open new account/i });

  private rightPanel = () => byId(this.page, 'rightPanel');
  private newAccountId = () => byId(this.page, 'newAccountId');

  async goto() {
    await this.page.goto('openaccount.htm', { waitUntil: 'domcontentloaded' });
    await this.assertOnPage();
  }

  async assertOnPage() {
    await expect(this.logoutLink()).toBeVisible();
    await expect(this.accountType()).toBeVisible();
    await expect(this.openBtn()).toBeVisible();
  }

  async openAccount(type: 'CHECKING' | 'SAVINGS' = 'SAVINGS') {
    await this.accountType().selectOption({ label: type });
    await this.fromAccount().selectOption({ index: 0 });

    await safeClick(this.openBtn());

    await expect(this.rightPanel()).toContainText(/Account Opened!/i);
    await expect(this.newAccountId()).toBeVisible();

    return (await this.newAccountId().innerText()).trim();
  }
}
