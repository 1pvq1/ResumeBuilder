import type { BlogPostRecord } from "../domain/blogPost";
import type { BlogSlugGenerator } from "../domain/blogPostRepository";
import { BlogMarkdownDocumentParser } from "../domain/blogMarkdownDocumentParser";

export interface BlogFetchResponse {
  ok: boolean;
  status: number;
  text(): Promise<string>;
}

export interface BlogFetchClient {
  fetch(url: string): Promise<BlogFetchResponse>;
  resolve(url: string, base?: string): string;
}

export interface BlogOfficialContentLoadResult {
  posts: BlogPostRecord[] | null;
  error: string | null;
  manifestUrl: string | null;
}

interface BlogManifestEntry {
  path: string;
  slug?: string;
}

export class BlogOfficialContentLoader {
  private readonly client: BlogFetchClient;
  private readonly parser: BlogMarkdownDocumentParser;
  private readonly slugGenerator: BlogSlugGenerator;

  constructor(
    client: BlogFetchClient,
    parser: BlogMarkdownDocumentParser,
    slugGenerator: BlogSlugGenerator,
  ) {
    this.client = client;
    this.parser = parser;
    this.slugGenerator = slugGenerator;
  }

  async load(path: string): Promise<BlogOfficialContentLoadResult> {
    const manifestUrl = this.client.resolve(path);
    try {
      const manifestResponse = await this.client.fetch(manifestUrl);
      if (!manifestResponse.ok) return { posts: null, error: `Manifest request failed (${manifestResponse.status}).`, manifestUrl };
      const entries = parseManifest(await manifestResponse.text());
      if (!entries) return { posts: null, error: "Manifest must contain version 1 and a posts array of Markdown paths.", manifestUrl };

      const slugCounts = new Map<string, number>();
      const posts = await Promise.all(entries.map(async (entry) => {
        const postUrl = this.client.resolve(entry.path, manifestUrl);
        const response = await this.client.fetch(postUrl);
        if (!response.ok) throw new Error(`Could not load ${entry.path} (${response.status}).`);
        const parsed = this.parser.parse(await response.text());
        if (!parsed.document) throw new Error(`${entry.path}: ${parsed.error ?? "Invalid Markdown."}`);
        const baseSlug = entry.slug?.trim() || this.slugGenerator.create(parsed.document.metadata.title) || "official-post";
        const slug = makeUniqueSlug(baseSlug, slugCounts);
        const timestamp = `${parsed.document.metadata.date}T00:00:00.000Z`;
        return {
          id: `official:${postUrl}`,
          slug,
          markdown: parsed.document.markdown,
          createdAt: timestamp,
          updatedAt: timestamp,
          origin: "official" as const,
        };
      }));
      return { posts, error: null, manifestUrl };
    } catch (error) {
      return { posts: null, error: error instanceof Error ? error.message : "Could not load official Blog content.", manifestUrl };
    }
  }
}

export class BrowserBlogFetchClient implements BlogFetchClient {
  async fetch(url: string) {
    return fetch(url);
  }

  resolve(url: string, base?: string) {
    const fallbackBase = typeof window === "undefined" ? "http://localhost/" : window.location.href;
    return new URL(url, base ?? fallbackBase).toString();
  }
}

function parseManifest(source: string): BlogManifestEntry[] | null {
  try {
    const value = JSON.parse(source) as { version?: unknown; posts?: unknown };
    if (value.version !== 1 || !Array.isArray(value.posts)) return null;
    const entries = value.posts.map((entry) => {
      if (typeof entry === "string") return { path: entry };
      if (!entry || typeof entry !== "object") return null;
      const candidate = entry as Partial<BlogManifestEntry>;
      return typeof candidate.path === "string" && (!candidate.slug || typeof candidate.slug === "string") ? candidate : null;
    });
    return entries.every((entry): entry is BlogManifestEntry => entry !== null) ? entries : null;
  } catch {
    return null;
  }
}

function makeUniqueSlug(baseSlug: string, counts: Map<string, number>) {
  const count = counts.get(baseSlug) ?? 0;
  counts.set(baseSlug, count + 1);
  return count === 0 ? baseSlug : `${baseSlug}-${count + 1}`;
}
