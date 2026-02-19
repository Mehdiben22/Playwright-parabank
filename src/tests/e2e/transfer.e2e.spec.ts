import { test } from '@playwright/test';
import { tags } from '../../utils/testTags';
import { TransferFundsPage } from '../../pages/TransferFundsPage';

test(`transfer funds ${tags.e2e}`, async ({ page }) => {
  const transfer = new TransferFundsPage(page);

  await transfer.goto();
  await transfer.transfer('10', 0, 1);
});
