import { expect, test } from "@playwright/test";

test("settings shell exposes timeline appearance and motion controls", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Theme").selectOption("cyberpunk");
  await page.getByRole("button", { name: "Open settings" }).click();

  await expect(page.getByRole("heading", { name: "Interface System" })).toBeVisible();
  await page.locator("#settings-appearance-density").selectOption("presentation");
  await page.locator("#settings-surface-style").selectOption("glass");
  await page.locator("#settings-corner-style").selectOption("geometric");
  await page.locator("#settings-elevation-style").selectOption("ambient");
  await page.locator("#settings-interaction-style").selectOption("expressive");
  await expect(page.locator(".pg-platform-shell__style-preview")).toHaveAttribute("data-ui-surface", "glass");

  await expect(page.getByRole("heading", { name: "Timeline System" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Timeline motion" })).toHaveCount(0);

  await page.getByRole("button", { name: "Motion" }).click();
  await expect(page.getByRole("heading", { name: "System Motion" })).toBeVisible();
  await page.locator("#settings-motion-profile").selectOption("expressive");
  await page.locator("#settings-transition-style").selectOption("reveal");
  await page.locator("#settings-feedback-motion").selectOption("emphasis");
  await expect(page.locator(".pg-platform-shell__system-motion-preview")).toHaveAttribute("data-ui-motion", "expressive");

  await expect(page.getByRole("heading", { name: "Timeline Motion", exact: true })).toBeVisible();
  await page.getByRole("combobox", { name: "Timeline motion" }).selectOption("data-flow");
  await expect(page.locator(".pg-platform-shell__motion-wireframe")).toHaveAttribute("data-motion", "data-flow");
});

test("utility rail defaults to icon buttons and mode toggles directly", async ({ page }) => {
  await page.goto("/");

  const headerWidth = await page.locator(".pg-platform-shell__header-inner").evaluate((element) => element.getBoundingClientRect().width);
  const viewportWidth = page.viewportSize()?.width ?? headerWidth;
  expect(Math.abs(headerWidth - viewportWidth)).toBeLessThan(2);

  await page.getByRole("button", { name: "Page help guide" }).hover();
  await expect(page.locator("#platform-page-help")).toHaveCSS("opacity", "1");

  const modeButton = page.getByRole("button", { name: "Switch to edit mode" });
  await expect(modeButton).toBeVisible();
  await expect(modeButton.locator(".pg-platform-shell__utility-label")).toBeHidden();

  await modeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-app-mode", "edit");

  await page.getByRole("button", { name: "Switch to view mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-app-mode", "view");
});

test("edit mode exposes homepage content and layout controls", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Switch to edit mode" }).click();
  await expect(page.getByRole("complementary", { name: "Homepage editing controls" })).toBeVisible();

  await page.getByLabel("Tagline").fill("Custom homepage signal");
  await page.getByRole("combobox", { name: "Layout" }).selectOption("dashboard");
  await page.getByRole("combobox", { name: "Hero" }).selectOption("visual-led");
  await page.getByRole("combobox", { name: "Visual" }).selectOption("competency-radar");
  await expect(page.locator(".pg-home")).toHaveAttribute("data-home-layout", "dashboard");
  await expect(page.locator(".pg-home")).toHaveAttribute("data-home-hero", "visual-led");
  await expect(page.locator(".pg-home")).toHaveAttribute("data-home-visual", "competency-radar");
  await expect(page.locator(".p-home-hero__visual")).toHaveAttribute("data-home-visual", "competency-radar");
  await expect(page.getByText("Custom homepage signal")).toBeVisible();

  await page.getByRole("button", { name: "Open settings" }).click();
  await page.locator(".pg-platform-shell__settings-nav").getByRole("button", { name: "Home" }).click();
  await expect(page.getByRole("heading", { name: "Homepage Layout" })).toBeVisible();
  await page.getByRole("combobox", { name: "Hero visual" }).selectOption("capability-map");
  await page.getByRole("combobox", { name: "Project display" }).selectOption("dense-list");
  await page.getByRole("combobox", { name: "Writing display" }).selectOption("hidden");
  await expect(page.locator(".pg-platform-shell__home-layout-preview")).toHaveAttribute("data-home-visual", "capability-map");
  await expect(page.locator(".pg-platform-shell__home-layout-preview")).toHaveAttribute("data-home-projects", "dense-list");
  await expect(page.locator(".pg-platform-shell__home-layout-preview")).toHaveAttribute("data-home-writing", "hidden");
});

test("settings keeps mode-gated options visible but unavailable", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open settings" }).click();

  await page.locator(".pg-platform-shell__settings-nav").getByRole("button", { name: "Home" }).click();
  await expect(page.getByRole("heading", { name: "Homepage Content" })).toBeVisible();
  await expect(page.getByLabel("Tagline")).toBeVisible();
  await expect(page.getByLabel("Tagline")).toBeDisabled();
  await expect(page.getByLabel("Introduction")).toBeVisible();
  await expect(page.getByLabel("Introduction")).toBeDisabled();
  await expect(page.getByRole("button", { name: "Reset homepage copy" })).toBeDisabled();

  await page.locator(".pg-platform-shell__settings-nav").getByRole("button", { name: "Content" }).click();
  await expect(page.getByRole("heading", { name: "Blog" })).toBeVisible();
  const manifestInputs = page.getByLabel("Manifest path");
  await expect(manifestInputs).toHaveCount(3);
  await expect(manifestInputs.first()).toBeDisabled();
  await expect(page.getByRole("button", { name: "Reload content" }).first()).toBeDisabled();
});
