export const appNavItems = [
  { to: "/", label: "Home" },
  { to: "/resume", label: "Resume" },
  { to: "/blog", label: "Blog" },
  { to: "/portfolio", label: "Portfolio" },
] as const;

export const routePatterns = {
  home: "/",
  resumeIndex: "/resume",
  resumeCreate: "/resume/new",
  resumeProfile: "/resume/:profileId",
  resumeDocument: "/resume/my/:resumeId",
  resumeDocumentEdit: "/resume/my/:resumeId/edit",
  resumeDocumentPrint: "/resume/my/:resumeId/print",
  resumePrint: "/resume/:profileId/print",
  blogIndex: "/blog",
  blogPost: "/blog/:slug",
  blogManage: "/blog/manage",
  blogCreate: "/blog/manage/new",
  blogEdit: "/blog/manage/:postId/edit",
  portfolioIndex: "/portfolio",
  cyberpunkLab: "/lab/cyberpunk",
} as const;

export function isResumePrintPath(pathname: string) {
  return /^\/resume\/(?:general|security|dev|my\/[^/]+)\/print\/?$/.test(pathname);
}

export function isResumeViewerPath(pathname: string) {
  return /^\/resume\/(?:general|security|dev)\/?$/.test(pathname);
}

export function isResumeDocumentViewerPath(pathname: string) {
  return /^\/resume\/my\/[^/]+\/?$/.test(pathname) && !isResumePrintPath(pathname);
}

export function isResumeDocumentEditPath(pathname: string) {
  return /^\/resume\/my\/[^/]+\/edit\/?$/.test(pathname);
}

export function isResumeShelllessPath(pathname: string) {
  return isResumePrintPath(pathname) || isResumeViewerPath(pathname) || isResumeDocumentViewerPath(pathname) || isResumeDocumentEditPath(pathname);
}
