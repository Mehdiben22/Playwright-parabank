import { Page, expect } from '@playwright/test';
import { byId, safeClick } from '../utils/selectors';

export class TransferFundsPage {
    constructor(private page: Page) { }

    private logoutLink = () => this.page.getByRole('link', { name: /log out/i });

    private amountInput = () => byId(this.page, 'amount');
    private fromAccountSelect = () => byId(this.page, 'fromAccountId');
    private toAccountSelect = () => byId(this.page, 'toAccountId');
    private transferBtn = () => this.page.getByRole('button', { name: /transfer/i });

    private rightPanel = () => byId(this.page, 'rightPanel');

    async goto() {
        await this.page.goto('transfer.htm', { waitUntil: 'domcontentloaded' });
        await this.assertOnPage();
    }

    async assertOnPage() {
        await expect(this.logoutLink()).toBeVisible();
        await expect(this.page).toHaveURL(/transfer\.htm/);
        await expect(this.amountInput()).toBeVisible();
        await expect(this.fromAccountSelect()).toBeVisible();
        await expect(this.toAccountSelect()).toBeVisible();
        await expect(this.transferBtn()).toBeVisible();
    }

    /** returns how many accounts are available in the dropdown */
    async getAccountsCount() {
        await expect(this.fromAccountSelect()).toBeVisible();

        const options = this.fromAccountSelect().locator('option');

        // ✅ wait until options are attached (not "visible")
        await expect
            .poll(async () => await options.count(), { timeout: 15_000 })
            .toBeGreaterThan(0);

        return await options.count();
    }

    /** Main action: transfer and return both account ids used */
    async transfer(amount: string, fromIndex = 0, toIndex = 1) {
        await this.amountInput().fill(amount);

        // guard: ensure indices are valid (better error than silent wrong behavior)
        const count = await this.getAccountsCount();
        if (count < 2) {
            throw new Error(
                `Not enough accounts to transfer. Found ${count} account(s). Create another account first.`
            );
        }
        if (fromIndex === toIndex) {
            throw new Error(`fromIndex and toIndex must be different. Got ${fromIndex} and ${toIndex}.`);
        }

        await this.fromAccountSelect().selectOption({ index: fromIndex });
        await this.toAccountSelect().selectOption({ index: toIndex });

        const fromAccountId = await this.fromAccountSelect()
            .locator('option:checked')
            .evaluate(el => (el as HTMLOptionElement).value);

        const toAccountId = await this.toAccountSelect()
            .locator('option:checked')
            .evaluate(el => (el as HTMLOptionElement).value);

        await safeClick(this.transferBtn());

        // "Transfer Complete!" is the real success text, keep it strict-ish
        await expect(this.rightPanel()).toContainText(/Transfer Complete/i);

        return { fromAccountId, toAccountId };
    }
}