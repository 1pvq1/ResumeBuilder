import { builtInResumeTemplateIds } from "../content/resumes";
import { featuredNavItems, primaryNavItems } from "./moduleManifest";

export const appNavItems = primaryNavItems;

export const featuredWorkNavItems = featuredNavItems;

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
  portfolioProject: "/portfolio/:slug",
  showcaseIndex: "/showcase",
  showcaseCollection: "/showcase/:collectionSlug",
  cyberpunkLab: "/lab/cyberpunk",
} as const;

const builtInResumePattern = builtInResumeTemplateIds.join("|");

export function isResumePrintPath(pathname: string) {
  return new RegExp(`^/resume/(?:${builtInResumePattern}|my/[^/]+)/print/?$`).test(pathname);
}

export function isResumeViewerPath(pathname: string) {
  return new RegExp(`^/resume/(?:${builtInResumePattern})/?$`).test(pathname);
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
