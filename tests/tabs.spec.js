import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/tabs.html");
});

test("first tab and panel visible by default", async ({ page }) => {
  const panel1 = page.locator("#panel-1");
  const panel2 = page.locator("#panel-2");
  const panel3 = page.locator("#panel-3");

  await expect(panel1).toBeVisible();
  await expect(panel2).toBeHidden();
  await expect(panel3).toBeHidden();

  const firstTab = page.locator('.tab[aria-controls="panel-1"]');
  await expect(firstTab).toHaveAttribute("aria-selected", "true");
});

test("click switches tabs", async ({ page }) => {
  await page.click('.tab[aria-controls="panel-2"]');

  await expect(page.locator("#panel-1")).toBeHidden();
  await expect(page.locator("#panel-2")).toBeVisible();
  await expect(page.locator("#panel-3")).toBeHidden();

  const tab2 = page.locator('.tab[aria-controls="panel-2"]');
  await expect(tab2).toHaveAttribute("aria-selected", "true");
});

test("ArrowRight cycles through tabs", async ({ page }) => {
  const firstTab = page.locator('.tab[aria-controls="panel-1"]');
  await firstTab.focus();

  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#panel-2")).toBeVisible();

  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#panel-3")).toBeVisible();

  // Wraps around
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#panel-1")).toBeVisible();
});

test("ArrowLeft cycles backward", async ({ page }) => {
  const firstTab = page.locator('.tab[aria-controls="panel-1"]');
  await firstTab.focus();

  // Wraps to last
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#panel-3")).toBeVisible();
});

test("Home and End keys", async ({ page }) => {
  // Focus second tab first
  await page.click('.tab[aria-controls="panel-2"]');
  const tab2 = page.locator('.tab[aria-controls="panel-2"]');
  await tab2.focus();

  await page.keyboard.press("Home");
  await expect(page.locator("#panel-1")).toBeVisible();

  await page.keyboard.press("End");
  await expect(page.locator("#panel-3")).toBeVisible();
});
