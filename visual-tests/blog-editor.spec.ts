import { expect, test } from "@playwright/test";

const markdownFixture = `---
title: Workspace verification
summary: A responsive Markdown editor verification document.
date: "2026-08-23"
category: engineering-notes
tags:
  - Markdown
  - TypeScript
---

## Rendered heading

- [x] Live preview
- [ ] Keyboard editing

| Feature | Status |
| --- | --- |
| Split workspace | Ready |

\`\`\`ts
const workspace: string = "ready";
\`\`\`
`;

test("Blog authoring opens in the permanent responsive Markdown workspace", async ({ page }) => {
  await page.goto("/");
  const editMode = page.getByRole("button", { name: "Switch to edit mode" });
  if (await editMode.isVisible()) await editMode.click();
  await page.goto("/blog/manage/new");

  await expect(page.getByRole("heading", { name: "New Blog Post" })).toBeVisible();
  await expect(page.locator(".p-blog-editor__header").getByRole("button", { name: "Preview", exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Hide preview" })).toHaveCount(0);

  const source = page.getByLabel("Markdown source");
  await expect(source).toBeVisible();
  await source.fill(markdownFixture);

  const mobile = (page.viewportSize()?.width ?? 1440) <= 1024;
  if (mobile) {
    await expect(page.getByRole("tabpanel", { name: "Editor" })).toBeVisible();
    await page.getByRole("tab", { name: "Preview" }).click();
    await expect(page.getByRole("tabpanel", { name: "Preview" })).toBeVisible();
    await expect(page.getByRole("tabpanel", { name: "Editor" })).toBeHidden();
  } else {
    const editorPanel = page.getByRole("tabpanel", { name: "Editor" });
    const previewPanel = page.getByRole("tabpanel", { name: "Preview" });
    await expect(editorPanel).toBeVisible();
    await expect(previewPanel).toBeVisible();
    const positions = await Promise.all([editorPanel, previewPanel].map((panel) => panel.evaluate((element) => element.getBoundingClientRect())));
    expect(positions[0].right).toBeLessThanOrEqual(positions[1].left + 2);
  }

  await expect(page.getByRole("heading", { name: "Workspace verification" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Rendered heading" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy code" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "Split workspace" })).toBeVisible();

  await page.getByRole("button", { name: "View metadata" }).click();
  const metadataDialog = page.getByRole("dialog", { name: "Current Markdown frontmatter" });
  await expect(metadataDialog).toBeVisible();
  await expect(metadataDialog.getByText("engineering-notes")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(metadataDialog).toBeHidden();

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});

test("Blog preview reports malformed frontmatter without hiding the editor", async ({ page }) => {
  await page.goto("/");
  const editMode = page.getByRole("button", { name: "Switch to edit mode" });
  if (await editMode.isVisible()) await editMode.click();
  await page.goto("/blog/manage/new");

  await page.getByLabel("Markdown source").fill("# Missing frontmatter");
  if ((page.viewportSize()?.width ?? 1440) <= 1024) await page.getByRole("tab", { name: "Preview" }).click();
  await expect(page.getByRole("heading", { name: "Complete the Markdown document" })).toBeVisible();
  await expect(page.getByText(/Start the document with YAML frontmatter/)).toBeVisible();
});
