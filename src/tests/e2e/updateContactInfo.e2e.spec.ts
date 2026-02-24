import { test } from '@playwright/test';
import { tags } from '../../utils/testTags';
import { UpdateContactInfoPage } from '../../pages/UpdateContactInfoPage';

test(`update contact info ${tags.e2e}`, async ({ page }) => {
  const profile = new UpdateContactInfoPage(page);

  await profile.goto();

  // Keep data realistic (and stable)
  await profile.updateContactInfo({
    firstName: 'John',
    lastName: 'Demo',
    phone: '0600000000',
  });
});