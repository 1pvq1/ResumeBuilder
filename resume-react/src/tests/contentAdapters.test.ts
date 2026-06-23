import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { blogCategories } from "../content/blog/categories";
import { BlogMarkdownDocumentParser } from "../features/blog/domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";
import { listPortfolioProjects, listFeaturedProjects } from "../content/portfolio";
import { getHomePageData, siteProfile } from "../content/site";

test("blog Markdown templates parse with configured categories", () => {
  const parser = new BlogMarkdownDocumentParser(new BlogPostPolicy(blogCategories));
  const paths = [
    "src/content/blog/templates/compose-multiplatform-practices.md",
    "src/content/blog/templates/rag-ai-engineering.md",
    "src/content/blog/templates/pentest-lateral-movement.md",
  ];
  const documents = paths.map((path) => parser.parse(readFileSync(path, "utf8")));

  assert.equal(documents.every((document) => document.document !== null), true);
  assert.equal(documents.every((document) => blogCategories.some((category) => category.id === document.document?.metadata.categoryId)), true);
});

test("portfolio adapter exposes featured projects for the home page", () => {
  const featuredProjects = listFeaturedProjects();
  assert.ok(featuredProjects.length >= 2);
  assert.equal(featuredProjects.every((project) => project.featured), true);
  assert.equal(listPortfolioProjects().length >= featuredProjects.length, true);
});

test("site adapter aggregates content for the homepage", () => {
  const homePageData = getHomePageData();
  assert.equal(homePageData.siteProfile.name, siteProfile.name);
  assert.equal(homePageData.resumeProfiles.length, 3);
  assert.equal(homePageData.featuredProjects.length >= 1, true);
});
