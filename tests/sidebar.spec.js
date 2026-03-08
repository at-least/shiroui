import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 375, height: 812 } });

test.beforeEach(async ({ page }) => {
  await page.goto("/index.html");
});

test("sidebar hidden on mobile by default", async ({ page }) => {
  const sidebar = page.locator("#docs-sidebar");
  await expect(sidebar).not.toHaveAttribute("data-open", "");
});

test("toggle opens and closes sidebar", async ({ page }) => {
  const toggle = page.locator("[data-sidebar-toggle]");
  const sidebar = page.locator("#docs-sidebar");

  await toggle.click();
  await expect(sidebar).toHaveAttribute("data-open", "");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  await toggle.click();
  await expect(sidebar).not.toHaveAttribute("data-open", "");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("overlay click closes sidebar", async ({ page }) => {
  const toggle = page.locator("[data-sidebar-toggle]");
  const sidebar = page.locator("#docs-sidebar");
  const overlay = page.locator("[data-sidebar-overlay]");

  await toggle.click();
  await expect(sidebar).toHaveAttribute("data-open", "");

  await overlay.click({ force: true });
  await expect(sidebar).not.toHaveAttribute("data-open", "");
});

test("Escape closes sidebar", async ({ page }) => {
  const toggle = page.locator("[data-sidebar-toggle]");
  const sidebar = page.locator("#docs-sidebar");

  await toggle.click();
  await expect(sidebar).toHaveAttribute("data-open", "");

  await page.keyboard.press("Escape");
  await expect(sidebar).not.toHaveAttribute("data-open", "");
});

test("sidebar link href points to correct page", async ({ page }) => {
  const toggle = page.locator("[data-sidebar-toggle]");
  await toggle.click();

  const link = page.locator('nav[aria-label="Documentation"] a:has-text("Button")');
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /button\.html/);
});
