import { useAppPreferences } from "@app/preferences/AppPreferencesProvider";
import { usePlatformIdentity } from "@app/identity/usePlatformIdentity";
import { usePlatformWorkspace } from "@app/workspace/PlatformWorkspaceProvider";
import { getHomePageData } from "@content/site";
import { usePortfolioContentSource } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { useBlogContentSource } from "@features/blog/presentation/providers/BlogContentSourceProvider";
import HomePage from "../HomePage";

export function HomeScreen() {
  const { siteProfile, resumeProfiles } = getHomePageData();
  const { appMode, home, isEditModeAvailable } = useAppPreferences();
  const { moduleReadiness, syncSuggestions } = usePlatformWorkspace();
  const { resolvedIdentity } = usePlatformIdentity();
  const { module: blogModule } = useBlogContentSource();
  const { featuredProjects, state: portfolioState } = usePortfolioContentSource();

  return <HomePage
    siteProfile={siteProfile}
    resumeProfiles={resumeProfiles}
    home={home}
    canEditHome={isEditModeAvailable && appMode === "edit"}
    moduleReadiness={moduleReadiness}
    syncSuggestions={syncSuggestions}
    resolvedIdentity={resolvedIdentity}
    featuredPosts={blogModule.queries.listFeatured()}
    featuredProjects={featuredProjects}
    portfolioState={portfolioState}
  />;
}
