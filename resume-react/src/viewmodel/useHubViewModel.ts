// src/viewmodel/useHubViewModel.ts
import { devProfile, securityProfile, generalProfile, mockPosts, mockProjects } from "../data";
import type { IResume } from "../domain/resume.types";
import type { IBlogPost } from "../domain/blog.types";
import type { IPortfolioItem } from "../domain/portfolio.types";

export function useHubViewModel() {
  const getResumeById = (id: string | undefined): IResume => {
    switch (id) {
      case "dev":
        return devProfile;
      case "sec":
      case "security":
        return securityProfile;
      case "general":
      default:
        return generalProfile;
    }
  };

  const getAllResumes = (): IResume[] => {
    return [devProfile, securityProfile, generalProfile];
  };

  const getBlogPosts = (): IBlogPost[] => {
    return mockPosts;
  };

  const getBlogPostById = (id: string | undefined): IBlogPost | undefined => {
    return mockPosts.find((post) => post.id === id);
  };

  const getPortfolioItems = (): IPortfolioItem[] => {
    return mockProjects;
  };

  const getPortfolioItemById = (id: string | undefined): IPortfolioItem | undefined => {
    return mockProjects.find((project) => project.id === id);
  };

  return {
    getResumeById,
    getAllResumes,
    getBlogPosts,
    getBlogPostById,
    getPortfolioItems,
    getPortfolioItemById,
  };
}
