import { test, expect } from "@playwright/test";
test.describe("CoffeeCart - Menu Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://coffee-cart.app/");
  });

  test(" @generic1 Verify the total price once buy one coffee", async ({
    page,
  }) => {
    await page.locator('[aria-label="Cafe Latte"]').click();

    const lattePrice = await page
      .locator('//h4[text()="Cafe Latte "]/small')
      .textContent();

    await page.getByRole("link", { name: "Cart page" }).click();

    const totalPrice = page.getByRole("button", {
      name: "Proceed to checkout",
    });

    expect(totalPrice).toHaveText("Total: " + lattePrice);
  });

  test(" @generic2 Verify the total price once buy three coffee", async ({
    page,
  }) => {
    const mochaPrice = await page
      .locator('//h4[text()="Mocha "]/small')
      .textContent();

    const flatWhitePrice = await page
      .locator('//h4[text()="Flat White "]/small')
      .textContent();

    const cappuccinoPrice = await page
      .locator('//h4[text()="Cappuccino "]/small')
      .textContent();

    await page.locator('[aria-label="Mocha"]').click();
    await page.locator('[aria-label="Cappuccino"]').click();
    await page.locator('[aria-label="Flat White"]').click();

    await page.getByRole("link", { name: "Cart page" }).click();

    const parsePrice = (text: string | null) =>
      parseFloat((text ?? "0").replace("$", ""));

    const expectedTotal =
      parsePrice(mochaPrice) +
      parsePrice(flatWhitePrice) +
      parsePrice(cappuccinoPrice);

    const totalPrice = page.getByRole("button", {
      name: "Proceed to checkout",
    });

    await expect(totalPrice).toHaveText(`Total: $${expectedTotal.toFixed(2)}`);
  });

  test("@generic3 Verify the total price once buy the same kind of coffee 2 unit", async ({
    page,
  }) => {
    const americanoPrice = await page
      .locator('//h4[text()="Americano "]/small')
      .textContent();

    await page.locator('[aria-label="Americano"]').click();

    await page.getByRole("link", { name: "Cart page" }).click();

    await page.getByRole("button", { name: "Add one Americano" }).click();

    const parsePrice = (text: string | null) =>
      parseFloat((text ?? "0").replace("$", ""));

    const expectedTotal = parsePrice(americanoPrice) * 2;

    const totalPrice = page.getByRole("button", {
      name: "Proceed to checkout",
    });

    await expect(totalPrice).toHaveText(`Total: $${expectedTotal.toFixed(2)}`);
  });
});
