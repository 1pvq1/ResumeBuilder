import { useAppPreferences } from "@app/preferences/AppPreferencesProvider";
import { usePlatformIdentity } from "@app/identity/usePlatformIdentity";
import { usePlatformWorkspace } from "@app/workspace/PlatformWorkspaceProvider";
import { getHomePageData } from "@content/site";
import { usePortfolioContentSource } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import type { BlogQueryService } from "@features/blog/application/BlogQueryService";
import HomePage from "../HomePage";

export function HomeScreen({ blogQueries }: { blogQueries: BlogQueryService }) {
  const { siteProfile, resumeProfiles } = getHomePageData();
  const { appMode, home, isEditModeAvailable } = useAppPreferences();
  const { moduleReadiness, syncSuggestions } = usePlatformWorkspace();
  const { resolvedIdentity } = usePlatformIdentity();
  const { featuredProjects, state: portfolioState } = usePortfolioContentSource();

  return <HomePage
    siteProfile={siteProfile}
    resumeProfiles={resumeProfiles}
    home={home}
    canEditHome={isEditModeAvailable && appMode === "edit"}
    moduleReadiness={moduleReadiness}
    syncSuggestions={syncSuggestions}
    resolvedIdentity={resolvedIdentity}
    featuredPosts={blogQueries.listFeatured()}
    featuredProjects={featuredProjects}
    portfolioState={portfolioState}
  />;
}
