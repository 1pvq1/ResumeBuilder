import type { PortfolioProject } from "../../../content/types";

export interface PortfolioFetchResponse {
  ok: boolean;
  status: number;
  text(): Promise<string>;
}

export interface PortfolioFetchClient {
  fetch(url: string): Promise<PortfolioFetchResponse>;
  resolve(url: string, base?: string): string;
}

export interface PortfolioOfficialContentLoadResult {
  projects: PortfolioProject[] | null;
  error: string | null;
  manifestUrl: string | null;
}

interface PortfolioManifestPathEntry {
  path: string;
}

type PortfolioManifestProject = PortfolioManifestPathEntry | Omit<PortfolioProject, "origin">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object";
}

export class PortfolioOfficialContentLoader {
  private readonly client: PortfolioFetchClient;

  constructor(client: PortfolioFetchClient) {
    this.client = client;
  }

  async load(path: string): Promise<PortfolioOfficialContentLoadResult> {
    const manifestUrl = this.client.resolve(path);

    try {
      const manifestResponse = await this.client.fetch(manifestUrl);
      if (!manifestResponse.ok) {
        return { projects: null, error: `Manifest request failed (${manifestResponse.status}).`, manifestUrl };
      }

      const entries = parseManifest(await manifestResponse.text());
      if (!entries) {
        return {
          projects: null,
          error: "Manifest must contain version 1 and a projects array of records or JSON paths.",
          manifestUrl,
        };
      }

      const projects = await Promise.all(entries.map(async (entry) => {
        if ("path" in entry) {
          const projectUrl = this.client.resolve(entry.path, manifestUrl);
          const response = await this.client.fetch(projectUrl);
          if (!response.ok) {
            throw new Error(`Could not load ${entry.path} (${response.status}).`);
          }
          return parseProject(JSON.parse(await response.text()), entry.path);
        }

        return parseProject(entry, "manifest");
      }));

      return { projects, error: null, manifestUrl };
    } catch (error) {
      return {
        projects: null,
        error: error instanceof Error ? error.message : "Could not load official Portfolio content.",
        manifestUrl,
      };
    }
  }
}

export class BrowserPortfolioFetchClient implements PortfolioFetchClient {
  async fetch(url: string) {
    return fetch(url);
  }

  resolve(url: string, base?: string) {
    const fallbackBase = typeof window === "undefined" ? "http://localhost/" : window.location.href;
    return new URL(url, base ?? fallbackBase).toString();
  }
}

function parseManifest(source: string): PortfolioManifestProject[] | null {
  try {
    const value = JSON.parse(source) as { version?: unknown; projects?: unknown };
    if (value.version !== 1 || !Array.isArray(value.projects)) {
      return null;
    }

    const entries = value.projects.map((entry) => {
      if (typeof entry === "string") {
        return { path: entry };
      }
      if (!isRecord(entry)) {
        return null;
      }
      if (typeof entry.path === "string") {
        return { path: entry.path };
      }
      return entry as PortfolioManifestProject;
    });

    return entries.every((entry): entry is PortfolioManifestProject => entry !== null) ? entries : null;
  } catch {
    return null;
  }
}

function parseStringArray(value: unknown, label: string, context: string) {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string" && item.trim())) {
    throw new Error(`${context}: ${label} must be an array of non-empty strings.`);
  }

  return value.map((item) => item.trim());
}

function parseOptionalStringArray(value: unknown, label: string, context: string) {
  if (value === undefined) {
    return undefined;
  }

  return parseStringArray(value, label, context);
}

function parseOptionalString(value: unknown, label: string, context: string) {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${context}: ${label} must be a non-empty string when provided.`);
  }
  return value.trim();
}

function parseProject(source: unknown, context: string): PortfolioProject {
  if (!isRecord(source)) {
    throw new Error(`${context}: project entry must be an object.`);
  }

  const slug = parseOptionalString(source.slug, "slug", context);
  const id = parseOptionalString(source.id, "id", context) ?? slug;
  const title = parseOptionalString(source.title, "title", context);
  const subtitle = parseOptionalString(source.subtitle, "subtitle", context);
  const summary = parseOptionalString(source.summary, "summary", context);
  const time = parseOptionalString(source.time, "time", context);
  const heroImage = parseOptionalString(source.heroImage, "heroImage", context);

  if (!id || !slug || !title || !subtitle || !summary || !time) {
    throw new Error(`${context}: project must include id/slug/title/subtitle/summary/time.`);
  }

  const images = parseStringArray(source.images, "images", context);

  return {
    id,
    slug,
    origin: "official",
    title,
    subtitle,
    summary,
    details: parseStringArray(source.details, "details", context),
    techStack: parseStringArray(source.techStack, "techStack", context),
    time,
    githubUrl: parseOptionalString(source.githubUrl, "githubUrl", context),
    liveUrl: parseOptionalString(source.liveUrl, "liveUrl", context),
    images,
    challengesSolved: parseStringArray(source.challengesSolved, "challengesSolved", context),
    featured: source.featured === true,
    heroImage: heroImage ?? images[0],
    gallery: parseOptionalStringArray(source.gallery, "gallery", context) ?? images,
    relatedPostSlugs: parseOptionalStringArray(source.relatedPostSlugs, "relatedPostSlugs", context),
    recommendedResumeProfileIds: parseOptionalStringArray(source.recommendedResumeProfileIds, "recommendedResumeProfileIds", context) as PortfolioProject["recommendedResumeProfileIds"],
  };
}
