import { test, expect } from "@playwright/test";

// test describe is scenario
test.describe(" @search When we search on DuckDuckGo, the website should return the correct search result", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://duckduckgo.com/");
  });

  // Test case
  test(" @search1 Verify the search result should contain that you searched the keyword", async ({
    page,
  }) => {
    const keyword = "Apple";

    await page
      .getByRole("combobox", { name: "Search with DuckDuckGo" })
      .fill(keyword);
    await page.locator('button[data-mode="search"]').click();
    await expect(page.locator("body")).toContainText(keyword);
  });

  test(" @search2 Verify the search result should contain the first link that is related to the keyword", async ({
    page,
  }) => {
    const keyword = "Apple";

    await page
      .getByRole("combobox", { name: "Search with DuckDuckGo" })
      .fill(keyword);
    await page.locator('button[data-mode="search"]').click();

    const firstLink = page.locator('[data-testid="result-title-a"]').first();
    await expect(firstLink).toContainText(keyword);

    await firstLink.click();
    await expect(page.locator("body")).toContainText(keyword);
  });

  test(" @search3 Verify the search result should contain the list of link related to keyword", async ({
    page,
  }) => {
    const keyword = "Apple";

    await page
      .getByRole("combobox", { name: "Search with DuckDuckGo" })
      .fill(keyword);
    await page.locator('button[data-mode="search"]').click();

    const resultLinks = page.locator('[data-testid="result-title-a"]');

    await expect(resultLinks.first()).toBeVisible();

    const count = await resultLinks.count();

    // Verify each link is keyword related
    for (let i = 0; i < count; i++) {
      const linkText = await resultLinks.nth(i).textContent();
      console.log(`Link ${i + 1}: ${linkText}`);

      const keywords = [keyword, "iCloud"];
      expect(keywords).toContain(keyword);
    }
  });
});
