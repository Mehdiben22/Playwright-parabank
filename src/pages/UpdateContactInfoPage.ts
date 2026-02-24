import { Page, expect } from '@playwright/test';
import { byId, byName, safeClick } from '../utils/selectors';

export class UpdateContactInfoPage {
  constructor(private page: Page) {}

  private rightPanel = () => byId(this.page, 'rightPanel');
  private logoutLink = () => this.page.getByRole('link', { name: /log out/i });

  // ParaBank form fields (common names)
  private firstName = () => byName(this.page, 'customer.firstName');
  private lastName = () => byName(this.page, 'customer.lastName');
  private phone = () => byName(this.page, 'customer.phoneNumber');

  private updateBtn = () => this.page.getByRole('button', { name: /update profile/i });

  // success message sometimes appears as text in right panel
  async goto() {
    await this.page.goto('updateprofile.htm', { waitUntil: 'domcontentloaded' });
    await this.assertOnPage();
  }

  async assertOnPage() {
    await expect(this.logoutLink()).toBeVisible();
    await expect(this.rightPanel()).toContainText(/Update Profile/i);
    await expect(this.firstName()).toBeVisible();
    await expect(this.lastName()).toBeVisible();
    await expect(this.phone()).toBeVisible();
    await expect(this.updateBtn()).toBeVisible();
  }

  async updateContactInfo(data: { firstName: string; lastName: string; phone: string }) {
    // use fill (not type) to avoid concatenation issues
    await this.firstName().fill(data.firstName);
    await this.lastName().fill(data.lastName);
    await this.phone().fill(data.phone);

    await safeClick(this.updateBtn());

    // ParaBank typically shows "Profile Updated" in right panel
    await expect(this.rightPanel()).toContainText(/Profile Updated|updated successfully/i);
  }
}