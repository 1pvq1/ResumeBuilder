import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import PlatformShell from "@app/PlatformShell";

const HomeRoute = lazy(() => import("@features/home/HomeRoute"));
const ResumeWorkspaceRoute = lazy(() => import("@features/resume/routes/ResumeWorkspaceRoute"));
const ResumeCreateRoute = lazy(() => import("@features/resume/routes/ResumeCreateRoute"));
const ResumeDocumentViewerRoute = lazy(() => import("@features/resume/routes/ResumeDocumentViewerRoute"));
const ResumeDocumentEditorRoute = lazy(() => import("@features/resume/routes/ResumeDocumentEditorRoute"));
const ResumeDocumentPrintRoute = lazy(() => import("@features/resume/routes/ResumeDocumentPrintRoute"));
const ResumeTemplateViewerRoute = lazy(() => import("@features/resume/routes/ResumeTemplateViewerRoute"));
const ResumeTemplatePrintRoute = lazy(() => import("@features/resume/routes/ResumeTemplatePrintRoute"));
const ResumeFeatureBoundary = lazy(() => import("@features/resume/routes/ResumeFeatureBoundary"));
const BlogIndexRoute = lazy(() => import("@features/blog/presentation/routes/BlogIndexRoute"));
const BlogPostRoute = lazy(() => import("@features/blog/presentation/routes/BlogPostRoute"));
const BlogManagementRoute = lazy(() => import("@features/blog/presentation/routes/BlogManagementRoute"));
const BlogEditorRoute = lazy(() => import("@features/blog/presentation/routes/BlogEditorRoute"));
const BlogFeatureBoundary = lazy(() => import("@features/blog/presentation/routes/BlogFeatureBoundary"));
const PortfolioPage = lazy(() => import("@features/portfolio/PortfolioPage"));
const PortfolioProjectPage = lazy(() => import("@features/portfolio/PortfolioProjectPage"));
const PortfolioFeatureBoundary = lazy(() => import("@features/portfolio/PortfolioFeatureBoundary"));
const ShowcasePage = lazy(() => import("@features/showcase/ShowcasePage"));
const ShowcaseCollectionPage = lazy(() => import("@features/showcase/ShowcaseCollectionPage"));
const ShowcaseFeatureBoundary = lazy(() => import("@features/showcase/ShowcaseFeatureBoundary"));
const CyberpunkLabPage = lazy(() => import("@features/lab/CyberpunkLabPage"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PlatformShell />}>
          <Route path="/" element={<HomeRoute />} />
          <Route element={<ResumeFeatureBoundary />}>
          <Route path="/resume" element={<ResumeWorkspaceRoute />} />
          <Route path="/resume/new" element={<ResumeCreateRoute />} />
          <Route path="/resume/my/:resumeId" element={<ResumeDocumentViewerRoute />} />
          <Route path="/resume/my/:resumeId/edit" element={<ResumeDocumentEditorRoute />} />
          <Route path="/resume/my/:resumeId/print" element={<ResumeDocumentPrintRoute />} />
          <Route path="/resume/:profileId" element={<ResumeTemplateViewerRoute />} />
          <Route path="/resume/:profileId/print" element={<ResumeTemplatePrintRoute />} />
          </Route>
          <Route element={<BlogFeatureBoundary />}>
            <Route path="/blog" element={<BlogIndexRoute />} />
            <Route path="/blog/manage" element={<BlogManagementRoute />} />
            <Route path="/blog/manage/new" element={<BlogEditorRoute isNew />} />
            <Route path="/blog/manage/:postId/edit" element={<BlogEditorRoute isNew={false} />} />
            <Route path="/blog/:slug" element={<BlogPostRoute />} />
          </Route>
          <Route element={<PortfolioFeatureBoundary />}>
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:slug" element={<PortfolioProjectPage />} />
          </Route>
          <Route element={<ShowcaseFeatureBoundary />}>
            <Route path="/showcase" element={<ShowcasePage />} />
            <Route path="/showcase/:collectionSlug" element={<ShowcaseCollectionPage />} />
          </Route>
          <Route path="/lab/cyberpunk" element={<CyberpunkLabPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
