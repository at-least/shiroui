import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/dialog.html");
});

test("open and close via close button", async ({ page }) => {
  const dialog = page.locator("#ex-dialog");
  await expect(dialog).not.toBeVisible();

  await page.click('button:has-text("Open Dialog")');
  await expect(dialog).toBeVisible();

  await dialog.locator(".dialog-close").click();
  await expect(dialog).not.toBeVisible();
});

test("close via Escape key", async ({ page }) => {
  const dialog = page.locator("#ex-dialog");
  await page.click('button:has-text("Open Dialog")');
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("close via backdrop click", async ({ page }) => {
  const dialog = page.locator("#ex-dialog");
  await page.click('button:has-text("Open Dialog")');
  await expect(dialog).toBeVisible();

  // Modal dialogs fill the viewport; clicking the dialog element itself
  // (not its inner content) triggers close. Use dispatchEvent to simulate.
  await dialog.evaluate((el) => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await expect(dialog).not.toBeVisible();
});

test("close via footer Cancel button", async ({ page }) => {
  const dialog = page.locator("#ex-dialog");
  await page.click('button:has-text("Open Dialog")');
  await expect(dialog).toBeVisible();

  await dialog.locator('button:has-text("Cancel")').click();
  await expect(dialog).not.toBeVisible();
});

test("close via footer Confirm button", async ({ page }) => {
  const dialog = page.locator("#ex-dialog");
  await page.click('button:has-text("Open Dialog")');
  await expect(dialog).toBeVisible();

  await dialog.locator('button:has-text("Confirm")').click();
  await expect(dialog).not.toBeVisible();
});

test("form dialog has inputs", async ({ page }) => {
  await page.click('button:has-text("Edit Profile")');
  const dialog = page.locator("#ex-dialog-form");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("#dlg-name")).toHaveValue("Kenya Hara");
  await expect(dialog.locator("#dlg-email")).toHaveValue("hara@ndc.co.jp");
});

test("Escape closes topmost dialog", async ({ page }) => {
  // Open first dialog
  await page.click('button:has-text("Open Dialog")');
  await expect(page.locator("#ex-dialog")).toBeVisible();

  // Open second dialog on top
  await page.evaluate(() =>
    document.getElementById("ex-dialog-del").showModal()
  );
  await expect(page.locator("#ex-dialog-del")).toBeVisible();

  // Escape closes only the topmost
  await page.keyboard.press("Escape");
  await expect(page.locator("#ex-dialog-del")).not.toBeVisible();
  await expect(page.locator("#ex-dialog")).toBeVisible();
});
