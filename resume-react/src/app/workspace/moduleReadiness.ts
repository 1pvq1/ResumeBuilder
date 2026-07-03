import { getPlatformModule } from "../moduleManifest";
import type {
  ModuleId,
  ModuleReadiness,
  NotificationItem,
  PortfolioDraft,
  ReadinessIssue,
  ReadinessLevel,
  ShowcaseDraft,
  ContentSyncSnapshot,
  ResumeDocument,
} from "../../content/types";
import type { BlogPost } from "../../features/blog/domain/blogPost";
import type { PortfolioProject, ShowcaseCollection, ShowcaseStory } from "../../content/types";

export function buildModuleReadinessState({
  resumeDocuments,
  blogPosts,
  portfolioProjects,
  portfolioDrafts,
  showcaseCollections,
  showcaseStories,
  showcaseDrafts,
  syncSnapshot,
  blogState,
  portfolioState,
  showcaseState,
}: {
  resumeDocuments: readonly ResumeDocument[];
  blogPosts: readonly BlogPost[];
  portfolioProjects: readonly PortfolioProject[];
  portfolioDrafts: readonly PortfolioDraft[];
  showcaseCollections: readonly ShowcaseCollection[];
  showcaseStories: readonly ShowcaseStory[];
  showcaseDrafts: readonly ShowcaseDraft[];
  syncSnapshot: ContentSyncSnapshot;
  blogState: "idle" | "loading" | "ready" | "error";
  portfolioState: "idle" | "loading" | "ready" | "error";
  showcaseState: "idle" | "loading" | "ready" | "error";
}) {
  const issues = [
    ...buildHomeIssues(portfolioProjects, showcaseCollections, blogPosts),
    ...buildResumeIssues(resumeDocuments),
    ...buildBlogIssues(blogPosts, blogState),
    ...buildPortfolioIssues(portfolioProjects, portfolioDrafts, syncSnapshot, portfolioState),
    ...buildShowcaseIssues(showcaseCollections, showcaseStories, showcaseDrafts, syncSnapshot, showcaseState, portfolioProjects, portfolioDrafts),
  ];

  const readiness = (["home", "resume", "blog", "portfolio", "showcase"] as const).map((moduleId) =>
    buildModuleReadiness(moduleId, issues.filter((issue) => issue.moduleId === moduleId)),
  );

  return {
    readiness,
    notifications: buildNotificationItems(issues, syncSnapshot),
  };
}

function buildModuleReadiness(moduleId: ModuleId, issues: readonly ReadinessIssue[]): ModuleReadiness {
  const label = getPlatformModule(moduleId).label;
  return {
    moduleId,
    label,
    authoringReadiness: resolveDimensionLevel(issues.filter((issue) => issue.dimension === "authoring")),
    publishingReadiness: resolveDimensionLevel(issues.filter((issue) => issue.dimension === "publishing")),
    issues,
  };
}

function resolveDimensionLevel(issues: readonly ReadinessIssue[]): ReadinessLevel {
  if (issues.length === 0) {
    return "published-ready";
  }

  if (issues.some((issue) => issue.level === "empty")) {
    return "empty";
  }

  if (issues.some((issue) => issue.level === "partial")) {
    return "partial";
  }

  return "ready";
}

function buildHomeIssues(
  portfolioProjects: readonly PortfolioProject[],
  showcaseCollections: readonly ShowcaseCollection[],
  blogPosts: readonly BlogPost[],
) {
  const issues: ReadinessIssue[] = [];
  if (blogPosts.length === 0) {
    issues.push(createIssue("home", "publishing", "partial", "missing-content", "Add writing signal", "Home benefits from at least one published note to round out the platform narrative.", "/blog"));
  }
  if (portfolioProjects.length === 0 && showcaseCollections.length === 0) {
    issues.push(createIssue("home", "publishing", "partial", "missing-content", "Publish featured work", "Home currently lacks published work modules to surface in its featured summaries.", "/portfolio"));
  }
  return issues;
}

function buildResumeIssues(resumeDocuments: readonly ResumeDocument[]) {
  const issues: ReadinessIssue[] = [];
  const primary = resumeDocuments[0];
  if (!primary) {
    issues.push(createIssue("resume", "authoring", "empty", "missing-content", "Create a working resume draft", "Resume templates exist, but no local working draft has been created yet.", "/resume"));
    return issues;
  }

  if (!primary.projects.length) {
    issues.push(createIssue("resume", "publishing", "partial", "missing-content", "Add project proof", "The current resume draft is missing project entries that can be promoted into Portfolio or Showcase.", `/resume/my/${primary.id}/edit`));
  }
  if (!primary.experience.length) {
    issues.push(createIssue("resume", "publishing", "partial", "missing-content", "Add experience context", "The current resume draft still needs experience entries for stronger public credibility.", `/resume/my/${primary.id}/edit`));
  }
  return issues;
}

function buildBlogIssues(
  blogPosts: readonly BlogPost[],
  blogState: "idle" | "loading" | "ready" | "error",
) {
  const issues: ReadinessIssue[] = [];
  if (blogState === "error") {
    issues.push(createIssue("blog", "publishing", "partial", "system", "Official blog source failed to load", "The configured Blog manifest could not be loaded. Public writing coverage may be incomplete.", "/blog"));
  }
  if (blogPosts.length === 0) {
    issues.push(createIssue("blog", "authoring", "empty", "missing-content", "No writing entries yet", "Add a note or import official content so the writing module has substance.", "/blog/manage"));
  }
  return issues;
}

function buildPortfolioIssues(
  portfolioProjects: readonly PortfolioProject[],
  portfolioDrafts: readonly PortfolioDraft[],
  syncSnapshot: ContentSyncSnapshot,
  portfolioState: "idle" | "loading" | "ready" | "error",
) {
  const issues: ReadinessIssue[] = [];
  const pendingSeeds = syncSnapshot.suggestions.filter((suggestion) => suggestion.targetModuleId === "portfolio" && suggestion.status === "pending");

  if (portfolioState === "error") {
    issues.push(createIssue("portfolio", "publishing", "partial", "system", "Official Portfolio source failed to load", "The configured Portfolio manifest could not be loaded. Public project coverage may be incomplete.", "/portfolio"));
  }
  if (portfolioProjects.length === 0 && portfolioDrafts.length === 0) {
    issues.push(createIssue("portfolio", "authoring", "empty", "missing-content", "No Portfolio drafts yet", "Create or accept a draft seed so Portfolio can evolve beyond its template-only state.", "/portfolio"));
  }
  if (portfolioProjects.length === 0) {
    issues.push(createIssue("portfolio", "publishing", "partial", "missing-content", "No published Portfolio records", "Portfolio has no official public project records yet.", "/portfolio"));
  }
  if (pendingSeeds.length > 0) {
    issues.push(createIssue("portfolio", "authoring", "partial", "sync", "Resume seeds are waiting", `${pendingSeeds.length} Resume-driven Portfolio draft suggestion${pendingSeeds.length === 1 ? "" : "s"} are ready to review.`, "/portfolio"));
  }

  return issues;
}

function buildShowcaseIssues(
  showcaseCollections: readonly ShowcaseCollection[],
  showcaseStories: readonly ShowcaseStory[],
  showcaseDrafts: readonly ShowcaseDraft[],
  syncSnapshot: ContentSyncSnapshot,
  showcaseState: "idle" | "loading" | "ready" | "error",
  portfolioProjects: readonly PortfolioProject[],
  portfolioDrafts: readonly PortfolioDraft[],
) {
  const issues: ReadinessIssue[] = [];
  const pendingSeeds = syncSnapshot.suggestions.filter((suggestion) => suggestion.targetModuleId === "showcase" && suggestion.status === "pending");
  const knownProjectSlugs = new Set([...portfolioProjects.map((project) => project.slug), ...portfolioDrafts.map((draft) => draft.slug)]);
  const orphanDrafts = showcaseDrafts.filter((draft) => !knownProjectSlugs.has(draft.projectSlug));

  if (showcaseState === "error") {
    issues.push(createIssue("showcase", "publishing", "partial", "system", "Official Showcase source failed to load", "The configured Showcase manifest could not be loaded. Public story coverage may be incomplete.", "/showcase"));
  }
  if (showcaseCollections.length === 0 && showcaseDrafts.length === 0) {
    issues.push(createIssue("showcase", "authoring", "empty", "missing-content", "No Showcase drafts yet", "Accept a Resume-driven story seed or add a draft story to establish narrative coverage.", "/showcase"));
  }
  if (showcaseCollections.length === 0 || showcaseStories.length === 0) {
    issues.push(createIssue("showcase", "publishing", "partial", "missing-content", "Showcase is not publicly populated", "Showcase still needs official collections and story coverage for public presentation.", "/showcase"));
  }
  if (pendingSeeds.length > 0) {
    issues.push(createIssue("showcase", "authoring", "partial", "sync", "Resume stories are waiting", `${pendingSeeds.length} Showcase seed suggestion${pendingSeeds.length === 1 ? "" : "s"} are ready for review.`, "/showcase"));
  }
  if (orphanDrafts.length > 0) {
    issues.push(createIssue("showcase", "publishing", "partial", "quality", "Draft stories need linked projects", `${orphanDrafts.length} Showcase draft${orphanDrafts.length === 1 ? "" : "s"} reference a project slug that is not yet available in Portfolio.`, "/showcase"));
  }
  return issues;
}

function buildNotificationItems(
  issues: readonly ReadinessIssue[],
  syncSnapshot: ContentSyncSnapshot,
): NotificationItem[] {
  const syncNotifications = syncSnapshot.suggestions
    .filter((suggestion) => suggestion.status === "pending")
    .map((suggestion) => ({
      id: `sync:${suggestion.id}`,
      moduleId: suggestion.targetModuleId,
      category: "sync" as const,
      title: suggestion.title,
      detail: suggestion.description,
      route: suggestion.route,
      severity: "action" as const,
      relatedSuggestionId: suggestion.id,
    }));

  const issueNotifications = issues.map((issue) => ({
    id: `issue:${issue.id}`,
    moduleId: issue.moduleId,
    category: issue.category === "system" ? "system" : issue.category === "quality" ? "quality" : "completion",
    title: issue.title,
    detail: issue.detail,
    route: issue.route,
    severity: issue.category === "system" ? "warning" : "info",
  })) satisfies NotificationItem[];

  return [...syncNotifications, ...issueNotifications];
}

function createIssue(
  moduleId: ModuleId,
  dimension: ReadinessIssue["dimension"],
  level: ReadinessLevel,
  category: ReadinessIssue["category"],
  title: string,
  detail: string,
  route: string,
): ReadinessIssue {
  return {
    id: `${moduleId}:${dimension}:${title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    moduleId,
    dimension,
    category,
    level,
    title,
    detail,
    route,
  };
}
