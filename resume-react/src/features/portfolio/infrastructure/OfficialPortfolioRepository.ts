import type { PortfolioProject } from "../../../content/types";

export class OfficialPortfolioRepository {
  private projects: PortfolioProject[] = [];

  list() {
    return this.projects.map((project) => ({ ...project }));
  }

  replace(projects: readonly PortfolioProject[]) {
    this.projects = projects.map((project) => ({ ...project, origin: "official" }));
  }

  clear() {
    this.projects = [];
  }

  findBySlug(slug: string) {
    return this.projects.find((project) => project.slug === slug) ?? null;
  }
}
