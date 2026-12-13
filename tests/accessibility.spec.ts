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

test("the enquiry wizard moves focus to each new step and the success message", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "A website Business site, landing page" }).click();
  await page.getByRole("button", { name: "Continue" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Tell us a little about it" })).toBeFocused();
  await expect(page.getByLabel("What would you like to achieve?")).toHaveAttribute("required", "");
  await page.getByLabel("What would you like to achieve?").fill("An internal test project");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("heading", { name: "Where can we reach you?" })).toBeFocused();
  await expect(page.getByLabel("Your name")).toHaveAttribute("required", "");
  await expect(page.getByLabel("Email", { exact: false })).toHaveAttribute("required", "");
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("heading", { name: "Tell us a little about it" })).toBeFocused();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("heading", { name: "Where can we reach you?" })).toBeFocused();
  await page.getByLabel("Your name").fill("Test User");
  await page.getByLabel("Email", { exact: false }).fill("test@example.com");
  await page.route("**/api/contact", (route) => route.fulfill({ status: 200, json: { success: true, message: "Test sent." } }));
  await page.getByRole("button", { name: "Get my free quote" }).click();
  await expect(page.getByRole("heading", { name: "Thank you, we've got it!" })).toBeFocused();
});

test("a service quote moves focus to the preselected enquiry step", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Get a quote for this" }).click();
  await expect(page.getByRole("heading", { name: "Tell us a little about it" })).toBeFocused();
});
