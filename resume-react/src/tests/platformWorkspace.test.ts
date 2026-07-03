import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createResumeFromTemplate } from "../features/resume/application/resumeDocument.service";
import { buildContentSyncSnapshot, derivePortfolioDraftFromSuggestion } from "../app/workspace/contentSync";
import { buildModuleReadinessState } from "../app/workspace/moduleReadiness";
import { getPlatformModuleByPath, primaryNavItems, featuredNavItems } from "../app/moduleManifest";

test("module registry resolves platform navigation groups and route ownership", () => {
  assert.deepEqual(primaryNavItems.map((item) => item.label), ["Home", "Resume", "Blog"]);
  assert.deepEqual(featuredNavItems.map((item) => item.label), ["Portfolio", "Showcase"]);
  assert.equal(getPlatformModuleByPath("/showcase/case-study").id, "showcase");
  assert.equal(getPlatformModuleByPath("/resume/my/abc123/edit").id, "resume");
});

test("content sync snapshot derives pending portfolio and showcase suggestions from resume projects", () => {
  const resume = { ...createResumeFromTemplate("dev"), id: "resume-dev-test" };
  const snapshot = buildContentSyncSnapshot({
    resumeDocuments: [resume],
    portfolioDrafts: [],
    showcaseDrafts: [],
  });

  const portfolioSuggestion = snapshot.suggestions.find((suggestion) => suggestion.targetType === "portfolio-project");
  const showcaseSuggestion = snapshot.suggestions.find((suggestion) => suggestion.targetType === "showcase-story");

  assert.ok(portfolioSuggestion);
  assert.ok(showcaseSuggestion);
  assert.equal(portfolioSuggestion?.status, "pending");
  assert.equal(showcaseSuggestion?.status, "pending");
});

test("derived portfolio drafts preserve source-link metadata for later sync tracking", () => {
  const resume = { ...createResumeFromTemplate("dev"), id: "resume-dev-test" };
  const snapshot = buildContentSyncSnapshot({
    resumeDocuments: [resume],
    portfolioDrafts: [],
    showcaseDrafts: [],
  });
  const suggestion = snapshot.suggestions.find((entry) => entry.targetType === "portfolio-project");
  assert.ok(suggestion);

  const draft = derivePortfolioDraftFromSuggestion(suggestion!, [resume], []);

  assert.ok(draft);
  assert.equal(draft?.sourceResumeDocumentId, "resume-dev-test");
  assert.equal(draft?.sourceResumeSectionId, "projects");
  assert.equal(draft?.sourceResumeItemId, suggestion?.sourceItemId);
});

test("module readiness reports empty portfolio and showcase states plus sync notifications", () => {
  const resume = { ...createResumeFromTemplate("dev"), id: "resume-dev-test" };
  const syncSnapshot = buildContentSyncSnapshot({
    resumeDocuments: [resume],
    portfolioDrafts: [],
    showcaseDrafts: [],
  });

  const state = buildModuleReadinessState({
    resumeDocuments: [resume],
    blogPosts: [],
    portfolioProjects: [],
    portfolioDrafts: [],
    showcaseCollections: [],
    showcaseStories: [],
    showcaseDrafts: [],
    syncSnapshot,
    blogState: "idle",
    portfolioState: "idle",
    showcaseState: "idle",
  });

  const portfolio = state.readiness.find((entry) => entry.moduleId === "portfolio");
  const showcase = state.readiness.find((entry) => entry.moduleId === "showcase");

  assert.equal(portfolio?.authoringReadiness, "empty");
  assert.equal(portfolio?.publishingReadiness, "partial");
  assert.equal(showcase?.authoringReadiness, "empty");
  assert.equal(showcase?.publishingReadiness, "partial");
  assert.ok(state.notifications.some((item) => item.category === "sync" && item.moduleId === "portfolio"));
});
