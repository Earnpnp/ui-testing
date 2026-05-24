import { type Locator, type Page, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly successLogoutMsg: Locator;
  readonly failedPassswordLoginMsg: Locator;
  readonly failedUsernameLoginMsg: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByRole("textbox", { name: "Username" });
    this.password = page.getByRole("textbox", { name: "Password" });
    this.loginBtn = page.getByRole("button", { name: " Login" });
    this.successLogoutMsg = page.locator("id=flash");
    this.failedPasswordLoginMsg = page.locator("id=flash");
    this.failedUsernameLoginMsg = page.locator("id=flash");
  }

  async goto() {
    await this.page.goto("https://the-internet.herokuapp.com/login");
  }

  async verifyOnLoginPage() {
    await expect(this.page).toHaveURL(/.*login/);
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async verifySuccessLogoutMsgShown() {
    await expect(this.successLogoutMsg).toContainText(
      "You logged out of the secure area!",
    );
  }

  async verifyFailedPasswordLoginMsgShown() {
    await expect(this.failedPasswordLoginMsg).toContainText(
      "Your password is invalid!",
    );
  }

  async verifyFailedUsernameLoginMsgShown() {
    await expect(this.failedUsernameLoginMsg).toContainText(
      "Your username is invalid!",
    );
  }
}
