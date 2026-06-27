import { expect, test } from "@playwright/test";

test("settings shell exposes timeline appearance and motion controls", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Theme").selectOption("cyberpunk");
  await page.getByRole("button", { name: "Open settings" }).click();

  await expect(page.getByRole("heading", { name: "Timeline System" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Timeline motion" })).toHaveCount(0);

  await page.getByRole("button", { name: "Motion" }).click();
  await expect(page.getByRole("heading", { name: "Timeline Motion", exact: true })).toBeVisible();
  await page.getByRole("combobox", { name: "Timeline motion" }).selectOption("signal-sweep");
  await expect(page.locator(".pg-platform-shell__motion-wireframe")).toHaveAttribute("data-motion", "signal-sweep");
});

test("utility rail defaults to icon buttons and mode toggles directly", async ({ page }) => {
  await page.goto("/");

  const modeButton = page.getByRole("button", { name: "Switch to edit mode" });
  await expect(modeButton).toBeVisible();
  await expect(modeButton.locator(".pg-platform-shell__utility-label")).toBeHidden();

  await modeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-app-mode", "edit");

  await page.getByRole("button", { name: "Switch to view mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-app-mode", "view");
});
