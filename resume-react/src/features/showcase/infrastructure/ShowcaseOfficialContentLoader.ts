import type { ContentOrigin, ShowcaseCollection, ShowcaseStory } from "../../../content/types";

export interface ShowcaseFetchResponse {
  ok: boolean;
  status: number;
  text(): Promise<string>;
}

export interface ShowcaseFetchClient {
  fetch(url: string): Promise<ShowcaseFetchResponse>;
  resolve(url: string, base?: string): string;
}

export interface ShowcaseOfficialContentLoadResult {
  collections: ShowcaseCollection[] | null;
  stories: ShowcaseStory[] | null;
  error: string | null;
  manifestUrl: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object";
}

function parseString(value: unknown, label: string, context: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${context}: ${label} must be a non-empty string.`);
  }
  return value.trim();
}

function parseStringArray(value: unknown, label: string, context: string) {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string" && item.trim())) {
    throw new Error(`${context}: ${label} must be an array of non-empty strings.`);
  }
  return value.map((item) => item.trim());
}

function parseBoolean(value: unknown) {
  return value === true;
}

function parseCollection(source: unknown, origin: ContentOrigin, context: string): ShowcaseCollection {
  if (!isRecord(source)) {
    throw new Error(`${context}: collection entry must be an object.`);
  }

  return {
    origin,
    id: parseString(source.id, "id", context),
    slug: parseString(source.slug, "slug", context),
    title: parseString(source.title, "title", context),
    summary: parseString(source.summary, "summary", context),
    coverImage: parseString(source.coverImage, "coverImage", context),
    storyIds: parseStringArray(source.storyIds, "storyIds", context),
    featured: parseBoolean(source.featured),
  };
}

function parseStory(source: unknown, origin: ContentOrigin, context: string): ShowcaseStory {
  if (!isRecord(source)) {
    throw new Error(`${context}: story entry must be an object.`);
  }

  const sortOrder = source.sortOrder;
  if (typeof sortOrder !== "number" || !Number.isFinite(sortOrder)) {
    throw new Error(`${context}: sortOrder must be a finite number.`);
  }

  return {
    origin,
    id: parseString(source.id, "id", context),
    collectionId: parseString(source.collectionId, "collectionId", context),
    projectSlug: parseString(source.projectSlug, "projectSlug", context),
    title: parseString(source.title, "title", context),
    eyebrow: parseString(source.eyebrow, "eyebrow", context),
    hook: parseString(source.hook, "hook", context),
    coverImage: parseString(source.coverImage, "coverImage", context),
    gallery: parseStringArray(source.gallery, "gallery", context),
    angle: parseString(source.angle, "angle", context),
    highlightPoints: parseStringArray(source.highlightPoints, "highlightPoints", context),
    ctaLabel: parseString(source.ctaLabel, "ctaLabel", context),
    sortOrder,
  };
}

export class ShowcaseOfficialContentLoader {
  private readonly client: ShowcaseFetchClient;

  constructor(client: ShowcaseFetchClient) {
    this.client = client;
  }

  async load(path: string, officialPortfolioSlugs: ReadonlySet<string>): Promise<ShowcaseOfficialContentLoadResult> {
    const manifestUrl = this.client.resolve(path);

    try {
      const response = await this.client.fetch(manifestUrl);
      if (!response.ok) {
        return { collections: null, stories: null, error: `Manifest request failed (${response.status}).`, manifestUrl };
      }

      const parsed = JSON.parse(await response.text()) as { version?: unknown; collections?: unknown; stories?: unknown };
      if (parsed.version !== 1 || !Array.isArray(parsed.collections) || !Array.isArray(parsed.stories)) {
        return {
          collections: null,
          stories: null,
          error: "Manifest must contain version 1 plus collections and stories arrays.",
          manifestUrl,
        };
      }

      const collections = parsed.collections.map((entry, index) => parseCollection(entry, "official", `collections[${index}]`));
      const stories = parsed.stories.map((entry, index) => parseStory(entry, "official", `stories[${index}]`));

      const collectionIds = new Set(collections.map((collection) => collection.id));
      for (const collection of collections) {
        for (const storyId of collection.storyIds) {
          if (!stories.some((story) => story.id === storyId)) {
            throw new Error(`Collection ${collection.slug} references missing story ${storyId}.`);
          }
        }
      }

      for (const story of stories) {
        if (!collectionIds.has(story.collectionId)) {
          throw new Error(`Story ${story.id} references missing collection ${story.collectionId}.`);
        }
        if (!officialPortfolioSlugs.has(story.projectSlug)) {
          throw new Error(`Story ${story.id} references missing official Portfolio project ${story.projectSlug}.`);
        }
      }

      return { collections, stories, error: null, manifestUrl };
    } catch (error) {
      return {
        collections: null,
        stories: null,
        error: error instanceof Error ? error.message : "Could not load official Showcase content.",
        manifestUrl,
      };
    }
  }
}

export class BrowserShowcaseFetchClient implements ShowcaseFetchClient {
  async fetch(url: string) {
    return fetch(url);
  }

  resolve(url: string, base?: string) {
    const fallbackBase = typeof window === "undefined" ? "http://localhost/" : window.location.href;
    return new URL(url, base ?? fallbackBase).toString();
  }
}
