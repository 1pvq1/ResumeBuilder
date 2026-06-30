import type { PortfolioProject } from "../../../content/types";
import { OfficialPortfolioRepository } from "../infrastructure/OfficialPortfolioRepository";

export class PortfolioQueryService {
  private readonly repository: OfficialPortfolioRepository;

  constructor(repository: OfficialPortfolioRepository) {
    this.repository = repository;
  }

  list() {
    return this.repository.list();
  }

  listFeatured() {
    return this.repository.list().filter((project) => project.featured);
  }

  findBySlug(slug?: string): PortfolioProject | null {
    if (!slug) {
      return null;
    }

    return this.repository.findBySlug(slug);
  }
}
