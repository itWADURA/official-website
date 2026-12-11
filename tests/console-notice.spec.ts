import { expect, test } from "@playwright/test";

test("production console warns against pasting untrusted code", async ({ page }) => {
  const notices: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "warning" && message.text().startsWith("itWADURA:")) notices.push(message.text());
  });
  await page.goto("/");
  await expect.poll(() => notices.length).toBe(1);
  expect(notices[0]).toContain("Never paste code");
});
