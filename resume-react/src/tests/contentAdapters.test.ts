import { test } from "node:test";
import { strict as assert } from "node:assert";
import { blogCategories, seedBlogPosts } from "../content/blog";
import { listPortfolioProjects, listFeaturedProjects } from "../content/portfolio";
import { getHomePageData, siteProfile } from "../content/site";

test("blog seed content has stable slugs and configured categories", () => {
  assert.ok(seedBlogPosts.length >= 3);
  assert.equal(seedBlogPosts[0]?.slug, seedBlogPosts[0]?.id);
  assert.equal(seedBlogPosts.every((post) => blogCategories.some((category) => category.id === post.categoryId)), true);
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
