import type { PortfolioProject, ShowcaseCollection, ShowcaseStory } from "../../../content/types";
import {
  BrowserShowcaseFetchClient,
  ShowcaseOfficialContentLoader,
  type ShowcaseFetchClient,
  type ShowcaseOfficialContentLoadResult,
} from "../infrastructure/ShowcaseOfficialContentLoader";
import { OfficialShowcaseRepository } from "../infrastructure/OfficialShowcaseRepository";
import { ShowcaseQueryService } from "./ShowcaseQueryService";

export class ShowcaseModule {
  readonly queries: ShowcaseQueryService;
  readonly templateCollections: readonly ShowcaseCollection[];
  readonly templateStories: readonly ShowcaseStory[];
  private readonly officialShowcase: OfficialShowcaseRepository;
  private readonly officialLoader: ShowcaseOfficialContentLoader;

  constructor(
    queries: ShowcaseQueryService,
    templateCollections: readonly ShowcaseCollection[],
    templateStories: readonly ShowcaseStory[],
    officialShowcase: OfficialShowcaseRepository,
    officialLoader: ShowcaseOfficialContentLoader,
  ) {
    this.queries = queries;
    this.templateCollections = templateCollections;
    this.templateStories = templateStories;
    this.officialShowcase = officialShowcase;
    this.officialLoader = officialLoader;
  }

  async loadOfficialContent(path: string, officialPortfolioProjects: readonly PortfolioProject[]): Promise<ShowcaseOfficialContentLoadResult> {
    if (!path.trim()) {
      this.officialShowcase.clear();
      return { collections: [], stories: [], error: null, manifestUrl: null };
    }

    const officialPortfolioSlugs = new Set(
      officialPortfolioProjects
        .filter((project) => project.origin === "official")
        .map((project) => project.slug),
    );

    const result = await this.officialLoader.load(path, officialPortfolioSlugs);
    if (result.collections && result.stories) {
      this.officialShowcase.replace(result.collections, result.stories);
    }
    return result;
  }
}

export function createShowcaseModule({
  templateCollections,
  templateStories,
  fetchClient = new BrowserShowcaseFetchClient(),
}: {
  templateCollections: readonly ShowcaseCollection[];
  templateStories: readonly ShowcaseStory[];
  fetchClient?: ShowcaseFetchClient;
}) {
  const officialShowcase = new OfficialShowcaseRepository();
  return new ShowcaseModule(
    new ShowcaseQueryService(officialShowcase),
    templateCollections,
    templateStories,
    officialShowcase,
    new ShowcaseOfficialContentLoader(fetchClient),
  );
}
