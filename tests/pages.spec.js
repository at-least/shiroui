// Smoke tests — every page loads without errors
import { test, expect } from "@playwright/test";

const pages = [
  ["/index.html", "Shiro UI"],
  ["/installation.html", "Installation"],
  ["/typography.html", "Typography"],
  ["/components/kitchen-sink.html", "Kitchen Sink"],
  ["/components/avatar.html", "Avatar"],
  ["/components/badge.html", "Badge"],
  ["/components/breadcrumb.html", "Breadcrumb"],
  ["/components/button.html", "Button"],
  ["/components/callout.html", "Callout"],
  ["/components/card.html", "Card"],
  ["/components/checkbox.html", "Checkbox"],
  ["/components/dialog.html", "Dialog"],
  ["/components/disclosure-group.html", "Disclosure Group"],
  ["/components/list.html", "List"],
  ["/components/navbar.html", "Navigation Bar"],
  ["/components/pagination.html", "Pagination"],
  ["/components/popover.html", "Popover"],
  ["/components/progress.html", "Progress"],
  ["/components/radio.html", "Radio"],
  ["/components/select.html", "Select"],
  ["/components/separator.html", "Separator"],
  ["/components/switch.html", "Switch"],
  ["/components/table.html", "Table"],
  ["/components/tabs.html", "Tabs"],
  ["/components/tag.html", "Tag"],
  ["/components/text-field.html", "Text Field"],
  ["/components/textarea.html", "Textarea"],
];

for (const [path, label] of pages) {
  test(`${label} page loads`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const res = await page.goto(path);
    expect(res.status()).toBe(200);
    expect(errors).toEqual([]);

    // Every page has a .shiro scope on body
    await expect(page.locator("body.shiro")).toBeVisible();
  });
}

test("sidebar has all navigation links", async ({ page }) => {
  await page.goto("/index.html");
  const nav = page.locator('nav[aria-label="Documentation"]');
  await expect(nav.locator("a")).toHaveCount(27);
  await expect(nav.locator('a:has-text("Introduction")')).toBeVisible();
  await expect(nav.locator('a:has-text("Button")')).toBeVisible();
  await expect(nav.locator('a:has-text("Textarea")')).toBeVisible();
});
