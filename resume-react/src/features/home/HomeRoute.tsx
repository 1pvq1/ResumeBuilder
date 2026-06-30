import type { BlogQueryService } from "../blog/application/BlogQueryService";
import { useBlogContentSource } from "../../app/BlogContentSourceProvider";
import { usePortfolioContentSource } from "../../app/PortfolioContentSourceProvider";
import HomePage from "./HomePage";

export default function HomeRoute({ blogQueries }: { blogQueries: BlogQueryService }) {
  useBlogContentSource();
  const { featuredProjects, state } = usePortfolioContentSource();
  return <HomePage featuredPosts={blogQueries.listFeatured()} featuredProjects={featuredProjects} portfolioState={state} />;
}
