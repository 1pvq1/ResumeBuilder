import type { PortfolioProject } from "../../../content/types";
import {
  BrowserPortfolioFetchClient,
  PortfolioOfficialContentLoader,
  type PortfolioFetchClient,
  type PortfolioOfficialContentLoadResult,
} from "../infrastructure/PortfolioOfficialContentLoader";
import { OfficialPortfolioRepository } from "../infrastructure/OfficialPortfolioRepository";
import { PortfolioQueryService } from "./PortfolioQueryService";

export class PortfolioModule {
  readonly queries: PortfolioQueryService;
  readonly templates: readonly PortfolioProject[];
  private readonly officialProjects: OfficialPortfolioRepository;
  private readonly officialLoader: PortfolioOfficialContentLoader;

  constructor(
    queries: PortfolioQueryService,
    templates: readonly PortfolioProject[],
    officialProjects: OfficialPortfolioRepository,
    officialLoader: PortfolioOfficialContentLoader,
  ) {
    this.queries = queries;
    this.templates = templates;
    this.officialProjects = officialProjects;
    this.officialLoader = officialLoader;
  }

  async loadOfficialContent(path: string): Promise<PortfolioOfficialContentLoadResult> {
    if (!path.trim()) {
      this.officialProjects.clear();
      return { projects: [], error: null, manifestUrl: null };
    }

    const result = await this.officialLoader.load(path);
    if (result.projects) {
      this.officialProjects.replace(result.projects);
    }
    return result;
  }
}

export function createPortfolioModule({
  templates,
  fetchClient = new BrowserPortfolioFetchClient(),
}: {
  templates: readonly PortfolioProject[];
  fetchClient?: PortfolioFetchClient;
}) {
  const officialProjects = new OfficialPortfolioRepository();
  return new PortfolioModule(
    new PortfolioQueryService(officialProjects),
    templates,
    officialProjects,
    new PortfolioOfficialContentLoader(fetchClient),
  );
}
