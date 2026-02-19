import { test } from '@playwright/test';
import { tags } from '../../utils/testTags';
import { TransferFundsPage } from '../../pages/TransferFundsPage';
import { FindTransactionsPage } from '../../pages/FindTransactionsPage';
import { OpenNewAccountPage } from '../../pages/OpenNewAccountPage';

test(`transfer funds and verify transaction ${tags.e2e}`, async ({ page }) => {
  const transfer = new TransferFundsPage(page);
  const find = new FindTransactionsPage(page);
  const open = new OpenNewAccountPage(page);

  const amount = '10';

  // Ensure at least 2 accounts
  await open.goto();
  await open.openAccount('SAVINGS');

  await transfer.goto();
  const { fromAccountId, toAccountId } = await transfer.transfer(amount, 0, 1);

  await find.goto();

  // Try from account first
  await find.selectAccount(fromAccountId);
  await find.findByAmount(amount);

  const fromHasNoResults = await find.hasNoResults().catch(() => false);
  if (fromHasNoResults) {
    // Try to account if from has no results
    await find.selectAccount(toAccountId);
    await find.findByAmount(amount);
  }

  await find.expectAtLeastOneResult();
});