export const appNavItems = [
  { to: "/", label: "Home" },
  { to: "/resume", label: "Resume" },
  { to: "/blog", label: "Blog" },
  { to: "/portfolio", label: "Portfolio" },
] as const;

export const routePatterns = {
  home: "/",
  resumeIndex: "/resume",
  resumeProfile: "/resume/:profileId",
  resumePrint: "/resume/:profileId/print",
  blogIndex: "/blog",
  blogPost: "/blog/:slug",
  portfolioIndex: "/portfolio",
  cyberpunkLab: "/lab/cyberpunk",
} as const;

export function isResumePrintPath(pathname: string) {
  return /^\/resume\/[^/]+\/print\/?$/.test(pathname);
}

export function isResumeViewerPath(pathname: string) {
  return /^\/resume\/[^/]+\/?$/.test(pathname) && !isResumePrintPath(pathname);
}
