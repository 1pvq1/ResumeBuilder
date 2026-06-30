import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { blogCategories } from "../content/blog/categories";
import { BlogMarkdownDocumentParser } from "../features/blog/domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";
import { listTemplatePortfolioProjects, listFeaturedTemplateProjects } from "../content/portfolio";
import {
  getTemplateShowcaseCollection,
  listFeaturedTemplateShowcaseCollections,
  listTemplateShowcaseStoriesForCollection,
} from "../content/showcase";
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
  const featuredProjects = listFeaturedTemplateProjects();
  assert.ok(featuredProjects.length >= 2);
  assert.equal(featuredProjects.every((project) => project.featured), true);
  assert.equal(featuredProjects.every((project) => project.origin === "template"), true);
  assert.equal(listTemplatePortfolioProjects().length >= featuredProjects.length, true);
});

test("showcase adapters expose featured collections backed by valid portfolio projects", () => {
  const featuredCollections = listFeaturedTemplateShowcaseCollections();
  assert.equal(featuredCollections.length >= 1, true);
  assert.equal(featuredCollections.every((collection) => collection.origin === "template"), true);

  const firstCollection = getTemplateShowcaseCollection(featuredCollections[0]?.slug);
  assert.equal(firstCollection?.featured, true);

  const stories = listTemplateShowcaseStoriesForCollection(featuredCollections[0]?.slug ?? "");
  assert.equal(stories.length >= 1, true);
  assert.equal(stories.every((story) => story.origin === "template"), true);
  assert.equal(
    stories.every((story) => listTemplatePortfolioProjects().some((project) => project.slug === story.projectSlug)),
    true,
  );
});

test("site adapter aggregates content for the homepage", () => {
  const homePageData = getHomePageData();
  assert.equal(homePageData.siteProfile.name, siteProfile.name);
  assert.equal(homePageData.resumeProfiles.length, 3);
  assert.deepEqual(homePageData.resumeProfiles.map((profile) => profile.id), ["general", "security", "dev"]);
});
