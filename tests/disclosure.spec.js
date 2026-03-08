import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/disclosure-group.html");
});

test("first item open by default", async ({ page }) => {
  const items = page.locator(".disclosure-group details");
  await expect(items.nth(0)).toHaveAttribute("open", "");
});

test("clicking second item closes first (accordion)", async ({ page }) => {
  const items = page.locator(".disclosure-group details");

  // Click second summary
  await items.nth(1).locator("summary").click();

  // Second is open, first is closed
  await expect(items.nth(1)).toHaveAttribute("open", "");
  await expect(items.nth(0)).not.toHaveAttribute("open", "");
});

test("clicking third item closes second", async ({ page }) => {
  const items = page.locator(".disclosure-group details");

  await items.nth(1).locator("summary").click();
  await expect(items.nth(1)).toHaveAttribute("open", "");

  await items.nth(2).locator("summary").click();
  await expect(items.nth(2)).toHaveAttribute("open", "");
  await expect(items.nth(1)).not.toHaveAttribute("open", "");
});

test("only one item open at a time after switching", async ({ page }) => {
  const group = page.locator(".snippet-preview .disclosure-group");
  const items = group.locator("details");

  // Open second, then third — each time only one should be open
  for (const i of [1, 2, 0]) {
    await items.nth(i).locator("summary").click();
    await expect(items.nth(i)).toHaveAttribute("open", "");
    // Wait for accordion logic (toggle event) to close other items
    for (let j = 0; j < 3; j++) {
      if (j !== i) await expect(items.nth(j)).not.toHaveAttribute("open", "");
    }
  }
});
