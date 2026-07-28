import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import type { PlatformRuntime } from "@app/bootstrap/createPlatformRuntime";
import PlatformShell from "@app/PlatformShell";

const HomeRoute = lazy(() => import("@features/home/HomeRoute"));
const ResumeWorkspaceRoute = lazy(() => import("@features/resume/routes/ResumeWorkspaceRoute"));
const ResumeCreateRoute = lazy(() => import("@features/resume/routes/ResumeCreateRoute"));
const ResumeDocumentViewerRoute = lazy(() => import("@features/resume/routes/ResumeDocumentViewerRoute"));
const ResumeDocumentEditorRoute = lazy(() => import("@features/resume/routes/ResumeDocumentEditorRoute"));
const ResumeDocumentPrintRoute = lazy(() => import("@features/resume/routes/ResumeDocumentPrintRoute"));
const ResumeTemplateViewerRoute = lazy(() => import("@features/resume/routes/ResumeTemplateViewerRoute"));
const ResumeTemplatePrintRoute = lazy(() => import("@features/resume/routes/ResumeTemplatePrintRoute"));
const BlogIndexRoute = lazy(() => import("@features/blog/presentation/routes/BlogIndexRoute"));
const BlogPostRoute = lazy(() => import("@features/blog/presentation/routes/BlogPostRoute"));
const BlogManagementRoute = lazy(() => import("@features/blog/presentation/routes/BlogManagementRoute"));
const BlogEditorRoute = lazy(() => import("@features/blog/presentation/routes/BlogEditorRoute"));
const PortfolioPage = lazy(() => import("@features/portfolio/PortfolioPage"));
const PortfolioProjectPage = lazy(() => import("@features/portfolio/PortfolioProjectPage"));
const ShowcasePage = lazy(() => import("@features/showcase/ShowcasePage"));
const ShowcaseCollectionPage = lazy(() => import("@features/showcase/ShowcaseCollectionPage"));
const CyberpunkLabPage = lazy(() => import("@features/lab/CyberpunkLabPage"));

function RouteFallback() {
  return (
    <main className="o-container pg-platform-shell__route-fallback" aria-live="polite">
      <section className="c-card c-card--soft">
        <p>Loading view...</p>
      </section>
    </main>
  );
}

export default function AppRoutes({ runtime }: { runtime: PlatformRuntime }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<PlatformShell />}>
          <Route path="/" element={<HomeRoute blogQueries={runtime.blogModule.queries} />} />
          <Route path="/resume" element={<ResumeWorkspaceRoute />} />
          <Route path="/resume/new" element={<ResumeCreateRoute />} />
          <Route path="/resume/my/:resumeId" element={<ResumeDocumentViewerRoute />} />
          <Route path="/resume/my/:resumeId/edit" element={<ResumeDocumentEditorRoute />} />
          <Route path="/resume/my/:resumeId/print" element={<ResumeDocumentPrintRoute />} />
          <Route path="/resume/:profileId" element={<ResumeTemplateViewerRoute />} />
          <Route path="/resume/:profileId/print" element={<ResumeTemplatePrintRoute />} />
          <Route path="/blog" element={<BlogIndexRoute module={runtime.blogModule} />} />
          <Route path="/blog/manage" element={<BlogManagementRoute module={runtime.blogModule} />} />
          <Route path="/blog/manage/new" element={<BlogEditorRoute module={runtime.blogModule} isNew />} />
          <Route path="/blog/manage/:postId/edit" element={<BlogEditorRoute module={runtime.blogModule} isNew={false} />} />
          <Route path="/blog/:slug" element={<BlogPostRoute module={runtime.blogModule} />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<PortfolioProjectPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/showcase/:collectionSlug" element={<ShowcaseCollectionPage />} />
          <Route path="/lab/cyberpunk" element={<CyberpunkLabPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
