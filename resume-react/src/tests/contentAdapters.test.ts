import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getBlogPost, listBlogPosts } from "../content/blog";
import { listPortfolioProjects, listFeaturedProjects } from "../content/portfolio";
import { getHomePageData, siteProfile } from "../content/site";

test("blog adapter exposes slugs and supports lookup", () => {
  const posts = listBlogPosts();
  assert.ok(posts.length >= 3);
  assert.equal(posts[0]?.slug, posts[0]?.id);
  assert.equal(getBlogPost(posts[1]?.slug)?.slug, posts[1]?.slug);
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
  assert.equal(homePageData.featuredPosts.length, 2);
  assert.equal(homePageData.featuredProjects.length >= 1, true);
});
