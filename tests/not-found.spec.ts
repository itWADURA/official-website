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
