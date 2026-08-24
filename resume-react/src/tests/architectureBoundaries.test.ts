import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const projectRoot = join(process.cwd(), "src");

function source(path: string) {
  return readFileSync(join(projectRoot, path), "utf8");
}

test("routes use lazy feature boundaries instead of eager feature imports", () => {
  const routes = source("app/routing/AppRoutes.tsx");
  assert.ok((routes.match(/lazy\(\(\) => import\(/g) ?? []).length >= 10);
  assert.equal(routes.includes('from "@features/resume"'), false);
});

test("resume page stylesheet remains an import-only barrel", () => {
  const stylesheet = source("features/resume/pages/resume.page.css").trim();
  assert.ok(stylesheet.length < 600);
  assert.ok(stylesheet.split("\n").every((line) => line.startsWith("@import")));
});

test("content type facade delegates ownership to bounded domain contracts", () => {
  const facade = source("content/types.ts");
  assert.ok(facade.includes('export * from "../domain/resume/model"'));
  assert.ok(facade.includes('export * from "../domain/platform/readiness"'));
  assert.equal(facade.includes("export interface ResumeDocument"), false);
});

test("root app delegates composition to bootstrap and feature runtimes stay route-owned", () => {
  assert.equal(source("app/App.tsx").trim(), 'export { default } from "./bootstrap/App";');
  assert.equal(source("app/bootstrap/App.tsx").includes("createPlatformRuntime"), false);
  assert.ok(source("features/blog/application/blogRuntime.ts").includes("createBlogModule"));
  assert.ok(source("features/portfolio/application/portfolioRuntime.ts").includes("createPortfolioModule"));
});

test("eager providers contain platform state only", () => {
  const providers = source("app/bootstrap/AppProviders.tsx");
  assert.ok(providers.includes("AppPreferencesProvider"));
  assert.ok(providers.includes("PlatformWorkspaceProvider"));
  assert.equal(providers.includes("BlogContentSourceProvider"), false);
  assert.equal(providers.includes("PortfolioContentSourceProvider"), false);
  assert.equal(providers.includes("ShowcaseContentSourceProvider"), false);
});

test("resume viewer delegates section presentation to bounded views", () => {
  const coordinator = source("features/resume/components/viewer/ResumeSections.tsx");
  assert.ok(coordinator.includes("ResumeAboutView"));
  assert.ok(coordinator.includes("ResumeCertificatesView"));
  assert.ok(coordinator.split("\n").length < 100);
});
