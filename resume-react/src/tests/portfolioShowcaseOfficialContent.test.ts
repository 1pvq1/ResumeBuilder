import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createPortfolioModule } from "../features/portfolio/application/PortfolioModule";
import { createShowcaseModule } from "../features/showcase/application/ShowcaseModule";
import type { PortfolioFetchClient, PortfolioFetchResponse } from "../features/portfolio/infrastructure/PortfolioOfficialContentLoader";
import type { ShowcaseFetchClient, ShowcaseFetchResponse } from "../features/showcase/infrastructure/ShowcaseOfficialContentLoader";

const officialProject = {
  id: "official-platform-analyzer",
  slug: "official-platform-analyzer",
  title: "Official Platform Analyzer",
  subtitle: "Canonical public project record.",
  summary: "Official summary.",
  details: ["Built the pipeline.", "Documented the architecture."],
  techStack: ["React", "TypeScript"],
  time: "2026",
  images: ["https://example.test/assets/portfolio/hero.png"],
  challengesSolved: ["Validation", "Delivery"],
  featured: true,
} as const;

const officialShowcaseManifest = {
  version: 1,
  collections: [
    {
      id: "official-systems",
      slug: "official-systems",
      title: "Official Systems",
      summary: "Curated public narratives.",
      coverImage: "https://example.test/assets/showcase/cover.png",
      storyIds: ["official-story"],
      featured: true,
    },
  ],
  stories: [
    {
      id: "official-story",
      collectionId: "official-systems",
      projectSlug: "official-platform-analyzer",
      title: "Official story",
      eyebrow: "Case Study",
      hook: "A public narrative that references the official portfolio record.",
      coverImage: "https://example.test/assets/showcase/story.png",
      gallery: ["https://example.test/assets/showcase/story.png"],
      angle: "How the public narrative frames the project.",
      highlightPoints: ["Clear framing", "Linked project truth"],
      ctaLabel: "Open collection",
      sortOrder: 1,
    },
  ],
} as const;

class FakeFetchClient implements PortfolioFetchClient, ShowcaseFetchClient {
  private readonly sources: Record<string, string>;

  constructor(sources: Record<string, string>) {
    this.sources = sources;
  }

  async fetch(url: string): Promise<PortfolioFetchResponse | ShowcaseFetchResponse> {
    const source = this.sources[url];
    return {
      ok: source !== undefined,
      status: source === undefined ? 404 : 200,
      text: async () => source ?? "",
    };
  }

  resolve(url: string, base?: string) {
    return new URL(url, base ?? "https://example.test/").toString();
  }
}

test("official Portfolio manifest loads only official public records", async () => {
  const module = createPortfolioModule({
    templates: [],
    fetchClient: new FakeFetchClient({
      "https://example.test/portfolio/manifest.json": JSON.stringify({ version: 1, projects: [officialProject] }),
    }),
  });

  const result = await module.loadOfficialContent("https://example.test/portfolio/manifest.json");

  assert.equal(result.error, null);
  assert.equal(module.queries.list().length, 1);
  assert.equal(module.queries.list()[0]?.origin, "official");
  assert.equal(module.templates.length, 0);
});

test("failed official Portfolio reload keeps the last valid catalog", async () => {
  const module = createPortfolioModule({
    templates: [],
    fetchClient: new FakeFetchClient({
      "https://example.test/portfolio/manifest.json": JSON.stringify({ version: 1, projects: [officialProject] }),
    }),
  });

  await module.loadOfficialContent("https://example.test/portfolio/manifest.json");
  const failed = await module.loadOfficialContent("https://example.test/portfolio/missing.json");

  assert.match(failed.error ?? "", /Manifest request failed/);
  assert.equal(module.queries.list()[0]?.slug, "official-platform-analyzer");
});

test("Showcase official content requires matching official Portfolio slugs", async () => {
  const portfolioModule = createPortfolioModule({
    templates: [],
    fetchClient: new FakeFetchClient({
      "https://example.test/portfolio/manifest.json": JSON.stringify({ version: 1, projects: [officialProject] }),
    }),
  });
  await portfolioModule.loadOfficialContent("https://example.test/portfolio/manifest.json");

  const module = createShowcaseModule({
    templateCollections: [],
    templateStories: [],
    fetchClient: new FakeFetchClient({
      "https://example.test/showcase/manifest.json": JSON.stringify(officialShowcaseManifest),
      "https://example.test/showcase/broken.json": JSON.stringify({
        ...officialShowcaseManifest,
        collections: [
          {
            ...officialShowcaseManifest.collections[0],
            storyIds: ["broken-story"],
          },
        ],
        stories: [
          {
            ...officialShowcaseManifest.stories[0],
            id: "broken-story",
            projectSlug: "missing-project",
          },
        ],
      }),
    }),
  });

  const success = await module.loadOfficialContent("https://example.test/showcase/manifest.json", portfolioModule.queries.list());
  assert.equal(success.error, null);
  assert.equal(module.queries.listCollections()[0]?.origin, "official");
  assert.equal(module.queries.listStoriesForCollection("official-systems")[0]?.origin, "official");

  const failed = await module.loadOfficialContent("https://example.test/showcase/broken.json", portfolioModule.queries.list());
  assert.match(failed.error ?? "", /missing official Portfolio project/);
  assert.equal(module.queries.listCollections()[0]?.slug, "official-systems");
  assert.equal(module.queries.listStoriesForCollection("official-systems")[0]?.projectSlug, "official-platform-analyzer");
});

test("malformed official manifests return stable validation errors", async () => {
  const portfolioModule = createPortfolioModule({
    templates: [],
    fetchClient: new FakeFetchClient({
      "https://example.test/portfolio/invalid.json": JSON.stringify({ version: 2, items: [] }),
    }),
  });
  const showcaseModule = createShowcaseModule({
    templateCollections: [],
    templateStories: [],
    fetchClient: new FakeFetchClient({
      "https://example.test/showcase/invalid.json": JSON.stringify({ version: 1, collections: [] }),
    }),
  });

  const portfolioResult = await portfolioModule.loadOfficialContent("https://example.test/portfolio/invalid.json");
  const showcaseResult = await showcaseModule.loadOfficialContent("https://example.test/showcase/invalid.json", []);

  assert.equal(portfolioResult.error, "Manifest must contain version 1 and a projects array of records or JSON paths.");
  assert.equal(showcaseResult.error, "Manifest must contain version 1 plus collections and stories arrays.");
});
