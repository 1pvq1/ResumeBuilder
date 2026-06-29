// src/domain/portfolio.types.ts

export interface IPortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  techStack: string[];
  time: string;
  githubUrl?: string;
  liveUrl?: string;
  images: string[];
  challengesSolved: string[];
  heroImage?: string;
  gallery?: string[];
  relatedPostSlugs?: string[];
  recommendedResumeProfileIds?: string[];
}
