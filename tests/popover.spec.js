import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/popover.html");
});

test("popover opens on trigger click", async ({ page }) => {
  const popover = page.locator("#ex-popover");
  await expect(popover).toBeHidden();

  await page.click('button[popovertarget="ex-popover"]');
  await expect(popover).toBeVisible();
});

test("popover closes on second trigger click", async ({ page }) => {
  const trigger = page.locator('button[popovertarget="ex-popover"]');
  const popover = page.locator("#ex-popover");

  await trigger.click();
  await expect(popover).toBeVisible();

  await trigger.click();
  await expect(popover).toBeHidden();
});

test("popover closes on outside click", async ({ page }) => {
  await page.click('button[popovertarget="ex-popover"]');
  await expect(page.locator("#ex-popover")).toBeVisible();

  // Click on the main content area (outside popover)
  await page.locator("h1").click();
  await expect(page.locator("#ex-popover")).toBeHidden();
});

test("popover menu has links", async ({ page }) => {
  await page.click('button[popovertarget="ex-popover"]');
  const popover = page.locator("#ex-popover");

  await expect(popover.locator("a")).toHaveCount(3);
  await expect(popover.locator('a:has-text("Edit")')).toBeVisible();
  await expect(popover.locator('a:has-text("Duplicate")')).toBeVisible();
  await expect(popover.locator('a:has-text("Delete")')).toBeVisible();
});

test("popover has separator", async ({ page }) => {
  await page.click('button[popovertarget="ex-popover"]');
  await expect(page.locator("#ex-popover hr")).toBeVisible();
});
