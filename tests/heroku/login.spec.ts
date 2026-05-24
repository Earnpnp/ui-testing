import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/heroku-login.page";
import { SecurePage } from "../../pages/heroku-secure.page";

// test describe is scenario
// test.describe("heroku", () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto("https://the-internet.herokuapp.com/login");
//     await expect(page).toHaveURL(/.*login/);
//   });

//   // Test case
//   test(" @login11 To verify that users can login successfully when input a correct username and password.", async ({
//     page,
//   }) => {
//     await page.getByLabel("Username").fill("tomsmith");
//     await page.getByLabel("Password").fill("SuperSecretPassword!");
//     await page.getByRole("button", { name: " Login" }).click();

//     const loginSuccessMsg = page.locator("id=flash");
//     await expect(loginSuccessMsg).toContainText(
//       "You logged into a secure area!",
//     );

//     await page.getByRole("link", { name: "Logout" }).click();

//     const logoutSuccessMsg = page.locator("id=flash");
//     await expect(logoutSuccessMsg).toContainText(
//       "You logged out of the secure area!",
//     );
//   });
// });

// Name follow name app
test.describe("Heroku app login", () => {
  let loginPage: LoginPage;
  let securePage: SecurePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    securePage = new SecurePage(page);
    await loginPage.goto();
  });

  // Name follow Test case given
  test("verifySuccessLoginMsgShown", async () => {
    await loginPage.verifySuccessLogoutMsgShown();
    await loginPage.login("tomsmith", "SuperSecretPassword!");
    await securePage.verifySuccessLoginMsgShown();
    await securePage.logout();
    await securePage.verifySuccessLoginMsgShown();
  });

  test("To verify that users can login unsuccessfully when they input a correct username but wrong password.", async () => {
    await loginPage.login("tomsmith", "Password!");
    await loginPage.verifyFailedPasswordLoginMsgShown();
  });

  test(" @login1234 To verify that users can login unsuccessfully when they input a username that did not exist.", async () => {
    await loginPage.login("tomholland", "Password!");
    await loginPage.verifyFailedUsernameLoginMsgShown();
  });
});
