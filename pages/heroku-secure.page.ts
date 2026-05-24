import { type Locator, type Page, expect } from "@playwright/test";

export class SecurePage {
  readonly page: Page;
  readonly logoutBtn: Locator;
  readonly successLoginMsg: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutBtn = page.getByRole("button", { name: "Logout" });
    this.successLoginMsg = page.locator("id=flash");
  }

  async logout() {
    await this.logoutBtn.click();
  }

  async verifySuccessLoginMsgShown() {
    await expect(this.successLoginMsg).toContainText(
      "You logged into a secure area!",
    );
  }
}
