import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/button.html");
});

test("copy button copies code to clipboard", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);

  const snippet = page.locator(".snippet").first();
  await snippet.locator('button[aria-label="Copy code"]').click();

  // Button text changes to "Copied"
  await expect(
    snippet.locator('button[aria-label="Copy code"]')
  ).toHaveText("Copied");

  // Reverts after timeout
  await expect(
    snippet.locator('button[aria-label="Copy code"]')
  ).toHaveText("Copy", { timeout: 3000 });
});

test("installation snippet tabs switch content", async ({ page }) => {
  await page.goto("/installation.html");

  const snippet = page.locator(".snippet:has(nav)");
  const npmPanel = snippet.locator('pre[data-panel="pm-npm"]');
  const pnpmPanel = snippet.locator('pre[data-panel="pm-pnpm"]');
  const bunPanel = snippet.locator('pre[data-panel="pm-bun"]');

  // npm active by default
  await expect(npmPanel).toHaveAttribute("data-active", "");

  // Switch to pnpm
  await snippet.locator('button[data-tab="pm-pnpm"]').click();
  await expect(pnpmPanel).toHaveAttribute("data-active", "");
  await expect(npmPanel).not.toHaveAttribute("data-active", "");

  // Switch to bun
  await snippet.locator('button[data-tab="pm-bun"]').click();
  await expect(bunPanel).toHaveAttribute("data-active", "");
  await expect(pnpmPanel).not.toHaveAttribute("data-active", "");
});
