import { expect, test } from "@playwright/test";

test("template translation creates editable Chinese and English print versions", async ({ page }) => {
  await page.route("**/api/resume/translate", async (route) => {
    const input = route.request().postDataJSON() as { segments: Record<string, string> };
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ segments: Object.fromEntries(Object.entries(input.segments).map(([key, value]) => [key, `译 ${value}`])) }),
    });
  });

  await page.goto("/resume/general");
  await page.getByRole("button", { name: "Translate to Chinese" }).click();
  await expect(page).toHaveURL(/\/resume\/my\/[^/]+$/);
  await expect(page.locator(".resume-language").getByRole("button", { name: "English" })).toBeVisible();

  await page.getByRole("link", { name: "Edit Resume" }).click();
  await expect(page).toHaveURL(/\/edit$/);
  await page.getByLabel("Personal Bio").fill("手动修改的中文简介");
  await page.locator(".resume-language").getByRole("button", { name: "English" }).click();
  await page.locator(".resume-language").getByRole("button", { name: "中文" }).click();
  await expect(page.getByLabel("Personal Bio")).toHaveValue("手动修改的中文简介");
  await expect(page.locator(".pg-resume-editor__status")).toHaveText("Saved");
  await page.getByRole("link", { name: "Back to Preview" }).click();
  await expect(page.getByText("手动修改的中文简介")).toBeVisible();

  await page.getByRole("link", { name: "Print Version" }).click();
  await expect(page).toHaveURL(/\/print$/);
  await expect(page.locator(".resume-paper-toolbar").getByRole("button", { name: "English" })).toBeVisible();
  await page.locator(".resume-paper-toolbar").getByRole("button", { name: "English" }).click();
  await expect(page).toHaveURL(/\/resume\/my\/[^/]+\/print$/);
  await expect(page.locator(".resume-paper-toolbar").getByRole("button", { name: "中文" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});
