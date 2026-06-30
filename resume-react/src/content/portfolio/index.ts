import { mockProjects as legacyProjects } from "./projects";
import type { PortfolioProject } from "../types";

export const templateProjects: PortfolioProject[] = legacyProjects.map<PortfolioProject>((project, index) => ({
  ...project,
  origin: "template",
  slug: project.id,
  featured: index < 2,
  heroImage: project.heroImage ?? project.images[0],
  gallery: project.gallery ?? project.images,
  recommendedResumeProfileIds: project.recommendedResumeProfileIds as PortfolioProject["recommendedResumeProfileIds"],
}));

export function listTemplatePortfolioProjects(): PortfolioProject[] {
  return templateProjects;
}

export function listFeaturedTemplateProjects(): PortfolioProject[] {
  return templateProjects.filter((project) => project.featured);
}

export function getTemplatePortfolioProject(slug?: string): PortfolioProject | null {
  if (!slug) {
    return null;
  }

  return templateProjects.find((project) => project.slug === slug) ?? null;
}

// Template reference aliases retained temporarily for internal compatibility.
export const listPortfolioProjects = listTemplatePortfolioProjects;
export const listFeaturedProjects = listFeaturedTemplateProjects;
export const getPortfolioProject = getTemplatePortfolioProject;
