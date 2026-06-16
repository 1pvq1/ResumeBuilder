import { test } from "node:test";
import { strict as assert } from "node:assert";
import { appNavItems, isResumePrintPath, routePatterns } from "../app/routeManifest";

test("global navigation is reduced to the four platform sections", () => {
  assert.deepEqual(
    appNavItems.map((item) => item.label),
    ["Home", "Resume", "Blog", "Portfolio"],
  );
});

test("route manifest keeps the expected public paths", () => {
  assert.equal(routePatterns.resumeIndex, "/resume");
  assert.equal(routePatterns.resumeProfile, "/resume/:profileId");
  assert.equal(routePatterns.resumePrint, "/resume/:profileId/print");
  assert.equal(routePatterns.blogPost, "/blog/:slug");
});

test("print route detection only matches resume print views", () => {
  assert.equal(isResumePrintPath("/resume/dev/print"), true);
  assert.equal(isResumePrintPath("/resume/security/print"), true);
  assert.equal(isResumePrintPath("/resume/dev"), false);
  assert.equal(isResumePrintPath("/blog"), false);
});
