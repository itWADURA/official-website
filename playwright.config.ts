import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3217",
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : undefined,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm start -- --port 3217",
    url: "http://127.0.0.1:3217",
    reuseExistingServer: false,
    env: { ...process.env, CLOUDFLARE_EMAIL_API_TOKEN: "", CLOUDFLARE_ACCOUNT_ID: "", CONTACT_FROM_EMAIL: "" },
    timeout: 30_000,
  },
});
