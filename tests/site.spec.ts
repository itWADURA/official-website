import { expect, test } from "@playwright/test";

test("tablet navigation stays usable without crowding the header", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Toggle menu" });
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("header").getByRole("link", { name: "Services", exact: true })).toBeVisible();
  await page.locator("header").getByRole("link", { name: "Get a Free Quote" }).click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#contact$/);
});

test("homepage and case study are available", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  expect((await page.goto("/"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: /what do you need help with/i })).toBeVisible();
  expect((await page.goto("/work/ciamox"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Ciamox" })).toBeVisible();
  expect((await page.goto("/work/not-a-project"))?.status()).toBe(404);
  expect(errors).toEqual([]);
});

test("quote form progresses and displays a delivery error", async ({ page }) => {
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({ status: 503, json: { error: "Delivery is unavailable." } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "A website Business site, landing page" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("What would you like to achieve?").fill("A test project description");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Your name").fill("Test User");
  await page.getByLabel("Email", { exact: false }).fill("test@example.com");
  await page.getByRole("button", { name: "Get my free quote" }).click();
  await expect(page.getByText("Delivery is unavailable.")).toBeVisible();
});
