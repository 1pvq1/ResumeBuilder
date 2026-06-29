import { mockProjects as legacyProjects } from "./projects";
import type { PortfolioProject } from "../types";

const projects: PortfolioProject[] = legacyProjects.map<PortfolioProject>((project, index) => ({
  ...project,
  slug: project.id,
  featured: index < 2,
  heroImage: project.heroImage ?? project.images[0],
  gallery: project.gallery ?? project.images,
  recommendedResumeProfileIds: project.recommendedResumeProfileIds as PortfolioProject["recommendedResumeProfileIds"],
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
