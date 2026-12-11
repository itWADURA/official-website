import { expect, test } from "@playwright/test";

test("selection states and form errors are exposed to assistive technology", async ({ page }) => {
  await page.goto("/");
  const industry = page.getByRole("button", { name: "Salons & Spas" });
  await industry.click();
  await expect(industry).toHaveAttribute("aria-pressed", "true");
  const service = page.getByRole("button", { name: "A website Business site, landing page" });
  await service.click();
  await expect(service).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("What would you like to achieve?").fill("A test project");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Your name").fill("Test User");
  await page.getByLabel("Email", { exact: false }).fill("test@example.com");
  await page.route("**/api/contact", (route) => route.fulfill({ status: 503, json: { error: "Delivery is unavailable." } }));
  await page.getByRole("button", { name: "Get my free quote" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Delivery is unavailable." })).toBeVisible();
});

test("mobile navigation and reduced motion work with keyboard activation", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile navigation is hidden at desktop widths");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Toggle menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.locator("header").getByRole("link", { name: "Services", exact: true }).last().click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});
