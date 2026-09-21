import { expect, test } from "@playwright/test";

test("editor icon toolbar and section navigation stay usable", async ({ page }) => {
  await page.goto("/resume/new?template=general");
  await expect(page).toHaveURL(/\/resume\/my\/[^/]+\/edit$/);

  const editor = page.locator(".pg-resume-editor");
  const workspace = page.getByRole("link", { name: "Workspace" });
  await expect(workspace).toBeVisible();
  await workspace.hover();
  await expect(workspace.locator("..")).toHaveAttribute("data-tooltip", "Workspace");
  await expect(page.getByRole("link", { name: "Back to Preview" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open A4 preview" })).toBeVisible();

  const layout = await page.evaluate(() => {
    const header = document.querySelector(".pg-resume-editor__topbar")!.getBoundingClientRect();
    const rail = document.querySelector(".pg-resume-editor__rail")!.getBoundingClientRect();
    const title = document.querySelector(".pg-resume-editor__title")!.getBoundingClientRect();
    return { headerBottom: header.bottom, railTop: rail.top, titleWidth: title.width, documentWidth: document.documentElement.scrollWidth, viewportWidth: window.innerWidth };
  });
  expect(layout.titleWidth).toBeGreaterThan(100);
  expect(layout.railTop).toBeGreaterThanOrEqual(layout.headerBottom - 2);
  expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);

  await page.getByRole("button", { name: "Split", exact: true }).click();
  await expect(editor).toHaveAttribute("data-surface", "split");
  await page.getByRole("button", { name: "Form", exact: true }).click();
  await expect(editor).toHaveAttribute("data-surface", "form");

  const about = page.getByRole("link", { name: "About", exact: true });
  await expect(about).toHaveAttribute("data-tooltip", "About");
  await page.getByRole("tab", { name: "Look" }).click();
  await expect(page.getByRole("tab", { name: "Look" })).toHaveAttribute("aria-selected", "true");
});
