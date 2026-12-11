import { expect, test } from "@playwright/test";

test("unknown routes offer a way home", async ({ page }) => {
  for (const path of ["/not-a-page", "/work/not-a-project"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "We couldn't find that page." })).toBeVisible();
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL("/");
  }
});

test("footer reaches the bottom of a tall viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1800 });
  for (const path of ["/not-a-page", "/work/not-a-project"]) {
    await page.goto(path);
    const bottom = await page.locator("footer").evaluate((footer) => footer.getBoundingClientRect().bottom);
    expect(bottom).toBeGreaterThanOrEqual(1800);
  }
});

test("case study footer reaches the bottom on tall screens", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 4000 });
  await page.goto("/work/ciamox");
  const bottom = await page.locator("footer").evaluate((footer) => footer.getBoundingClientRect().bottom);
  expect(bottom).toBeGreaterThanOrEqual(4000);
});
