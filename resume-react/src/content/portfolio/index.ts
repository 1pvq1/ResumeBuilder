import { mockProjects as legacyProjects } from "../../data/portfolio/mockProjects";
import type { PortfolioProject } from "../types";

const projects: PortfolioProject[] = legacyProjects.map((project, index) => ({
  ...project,
  slug: project.id,
  featured: index < 2,
}));

export function listPortfolioProjects(): PortfolioProject[] {
  return projects;
}

export function listFeaturedProjects(): PortfolioProject[] {
  return projects.filter((project) => project.featured);
}

export function getPortfolioProject(slug?: string): PortfolioProject | null {
  if (!slug) {
    return null;
  }

  return projects.find((project) => project.slug === slug) ?? null;
}
