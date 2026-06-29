import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  appNavItems,
  featuredWorkNavItems,
  isResumeDocumentEditPath,
  isResumeDocumentViewerPath,
  isResumePrintPath,
  isResumeShelllessPath,
  isResumeViewerPath,
  routePatterns,
} from "../app/routeManifest";

test("global navigation keeps shared items plus a featured-work pair", () => {
  assert.deepEqual(
    appNavItems.map((item) => item.label),
    ["Home", "Resume", "Blog"],
  );
  assert.deepEqual(
    featuredWorkNavItems.map((item) => item.label),
    ["Portfolio", "Showcase"],
  );
});

test("route manifest keeps the expected public paths", () => {
  assert.equal(routePatterns.resumeIndex, "/resume");
  assert.equal(routePatterns.resumeCreate, "/resume/new");
  assert.equal(routePatterns.resumeProfile, "/resume/:profileId");
  assert.equal(routePatterns.resumeDocument, "/resume/my/:resumeId");
  assert.equal(routePatterns.resumeDocumentEdit, "/resume/my/:resumeId/edit");
  assert.equal(routePatterns.resumeDocumentPrint, "/resume/my/:resumeId/print");
  assert.equal(routePatterns.resumePrint, "/resume/:profileId/print");
  assert.equal(routePatterns.blogPost, "/blog/:slug");
  assert.equal(routePatterns.blogManage, "/blog/manage");
  assert.equal(routePatterns.blogCreate, "/blog/manage/new");
  assert.equal(routePatterns.blogEdit, "/blog/manage/:postId/edit");
  assert.equal(routePatterns.portfolioProject, "/portfolio/:slug");
  assert.equal(routePatterns.showcaseIndex, "/showcase");
  assert.equal(routePatterns.showcaseCollection, "/showcase/:collectionSlug");
  assert.equal(routePatterns.cyberpunkLab, "/lab/cyberpunk");
});

test("print route detection only matches resume print views", () => {
  assert.equal(isResumePrintPath("/resume/dev/print"), true);
  assert.equal(isResumePrintPath("/resume/security/print"), true);
  assert.equal(isResumePrintPath("/resume/android/print"), true);
  assert.equal(isResumePrintPath("/resume/my/abc123/print"), true);
  assert.equal(isResumePrintPath("/resume/dev"), false);
  assert.equal(isResumePrintPath("/blog"), false);
});

test("built-in resume viewer route detection only matches canonical viewer pages", () => {
  assert.equal(isResumeViewerPath("/resume/general"), true);
  assert.equal(isResumeViewerPath("/resume/security"), true);
  assert.equal(isResumeViewerPath("/resume/dev"), true);
  assert.equal(isResumeViewerPath("/resume/android"), true);
  assert.equal(isResumeViewerPath("/resume/pentest"), true);
  assert.equal(isResumeViewerPath("/resume"), false);
  assert.equal(isResumeViewerPath("/resume/new"), false);
  assert.equal(isResumeViewerPath("/resume/my/abc123"), false);
  assert.equal(isResumeViewerPath("/resume/dev/print"), false);
  assert.equal(isResumeViewerPath("/portfolio"), false);
});

test("resume document viewer and edit routes are detected separately", () => {
  assert.equal(isResumeDocumentViewerPath("/resume/my/abc123"), true);
  assert.equal(isResumeDocumentViewerPath("/resume/my/abc123/print"), false);
  assert.equal(isResumeDocumentViewerPath("/resume/my/abc123/edit"), false);

  assert.equal(isResumeDocumentEditPath("/resume/my/abc123/edit"), true);
  assert.equal(isResumeDocumentEditPath("/resume/my/abc123"), false);
  assert.equal(isResumeDocumentEditPath("/resume/general"), false);
});

test("shellless route detection covers viewers, editor, and print modes", () => {
  assert.equal(isResumeShelllessPath("/resume/general"), true);
  assert.equal(isResumeShelllessPath("/resume/my/abc123"), true);
  assert.equal(isResumeShelllessPath("/resume/my/abc123/edit"), true);
  assert.equal(isResumeShelllessPath("/resume/my/abc123/print"), true);
  assert.equal(isResumeShelllessPath("/resume"), false);
  assert.equal(isResumeShelllessPath("/resume/new"), false);
});
