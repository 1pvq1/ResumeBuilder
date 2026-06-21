import { Navigate, Route, Routes } from "react-router-dom";
import PlatformShell from "./PlatformShell";
import HomePage from "../features/home/HomePage";
import {
  ResumeCreateRoute,
  ResumeDocumentEditorRoute,
  ResumeDocumentPrintRoute,
  ResumeDocumentViewerRoute,
  ResumeTemplatePrintRoute,
  ResumeTemplateViewerRoute,
  ResumeWorkspaceRoute,
} from "../features/resume";
import BlogListPage from "../features/blog/BlogListPage";
import BlogPostPage from "../features/blog/BlogPostPage";
import PortfolioPage from "../features/portfolio/PortfolioPage";
import CyberpunkLabPage from "../features/lab/CyberpunkLabPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PlatformShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/resume" element={<ResumeWorkspaceRoute />} />
        <Route path="/resume/new" element={<ResumeCreateRoute />} />
        <Route path="/resume/my/:resumeId" element={<ResumeDocumentViewerRoute />} />
        <Route path="/resume/my/:resumeId/edit" element={<ResumeDocumentEditorRoute />} />
        <Route path="/resume/my/:resumeId/print" element={<ResumeDocumentPrintRoute />} />
        <Route path="/resume/:profileId" element={<ResumeTemplateViewerRoute />} />
        <Route path="/resume/:profileId/print" element={<ResumeTemplatePrintRoute />} />
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/lab/cyberpunk" element={<CyberpunkLabPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
