import { Navigate, Route, Routes } from "react-router-dom";
import PlatformShell from "./PlatformShell";
import HomeRoute from "../features/home/HomeRoute";
import {
  ResumeCreateRoute,
  ResumeDocumentEditorRoute,
  ResumeDocumentPrintRoute,
  ResumeDocumentViewerRoute,
  ResumeTemplatePrintRoute,
  ResumeTemplateViewerRoute,
  ResumeWorkspaceRoute,
} from "../features/resume";
import type { BlogModule } from "../features/blog/application/BlogModule";
import BlogIndexRoute from "../features/blog/presentation/routes/BlogIndexRoute";
import BlogPostRoute from "../features/blog/presentation/routes/BlogPostRoute";
import BlogManagementRoute from "../features/blog/presentation/routes/BlogManagementRoute";
import BlogEditorRoute from "../features/blog/presentation/routes/BlogEditorRoute";
import PortfolioPage from "../features/portfolio/PortfolioPage";
import PortfolioProjectPage from "../features/portfolio/PortfolioProjectPage";
import ShowcasePage from "../features/showcase/ShowcasePage";
import ShowcaseCollectionPage from "../features/showcase/ShowcaseCollectionPage";
import CyberpunkLabPage from "../features/lab/CyberpunkLabPage";

export default function AppRoutes({ blogModule }: { blogModule: BlogModule }) {
  return (
    <Routes>
      <Route element={<PlatformShell />}>
        <Route path="/" element={<HomeRoute blogQueries={blogModule.queries} />} />
        <Route path="/resume" element={<ResumeWorkspaceRoute />} />
        <Route path="/resume/new" element={<ResumeCreateRoute />} />
        <Route path="/resume/my/:resumeId" element={<ResumeDocumentViewerRoute />} />
        <Route path="/resume/my/:resumeId/edit" element={<ResumeDocumentEditorRoute />} />
        <Route path="/resume/my/:resumeId/print" element={<ResumeDocumentPrintRoute />} />
        <Route path="/resume/:profileId" element={<ResumeTemplateViewerRoute />} />
        <Route path="/resume/:profileId/print" element={<ResumeTemplatePrintRoute />} />
        <Route path="/blog" element={<BlogIndexRoute module={blogModule} />} />
        <Route path="/blog/manage" element={<BlogManagementRoute module={blogModule} />} />
        <Route path="/blog/manage/new" element={<BlogEditorRoute module={blogModule} isNew />} />
        <Route path="/blog/manage/:postId/edit" element={<BlogEditorRoute module={blogModule} isNew={false} />} />
        <Route path="/blog/:slug" element={<BlogPostRoute module={blogModule} />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:slug" element={<PortfolioProjectPage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/showcase/:collectionSlug" element={<ShowcaseCollectionPage />} />
        <Route path="/lab/cyberpunk" element={<CyberpunkLabPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
