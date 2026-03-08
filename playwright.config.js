import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "dot" : "list",
  use: {
    baseURL: "http://127.0.0.1:8001",
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:8001",
    reuseExistingServer: !process.env.CI,
  },
});
