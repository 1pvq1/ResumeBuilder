import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getPageHelpContent } from "../app/pageHelpGuide.config";

test("page help guide resolves route-specific tips with a safe fallback", () => {
  assert.equal(getPageHelpContent("/").title, "Home tips");
  assert.equal(getPageHelpContent("/resume").title, "Resume tips");
  assert.equal(getPageHelpContent("/blog/manage").title, "Blog tips");
  assert.equal(getPageHelpContent("/portfolio").title, "Portfolio tips");
  assert.equal(getPageHelpContent("/showcase/platform-systems").title, "Showcase tips");
  assert.equal(getPageHelpContent("/unknown").title, "Using this page");
});
