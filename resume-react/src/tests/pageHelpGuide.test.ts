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

test("page help guide localizes route-specific help content for the app locale", () => {
  assert.equal(getPageHelpContent("/", "zh").title, "首页提示");
  assert.equal(getPageHelpContent("/resume", "zh").title, "简历提示");
  assert.equal(getPageHelpContent("/unknown", "zh").title, "使用此页面");
  assert.equal(getPageHelpContent("/", "fr").title, "Conseils pour l’accueil");
  assert.equal(getPageHelpContent("/unknown", "ru").title, "Как пользоваться страницей");
});
