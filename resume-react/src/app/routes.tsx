import { Navigate, Route, Routes } from "react-router-dom";
import PlatformShell from "./PlatformShell";
import HomePage from "../features/home/HomePage";
import ResumePage, { ResumeIndexPage, ResumePrintPage } from "../features/resume/ResumePage";
import BlogListPage from "../features/blog/BlogListPage";
import BlogPostPage from "../features/blog/BlogPostPage";
import PortfolioPage from "../features/portfolio/PortfolioPage";
import CyberpunkLabPage from "../features/lab/CyberpunkLabPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PlatformShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/resume" element={<ResumeIndexPage />} />
        <Route path="/resume/:profileId" element={<ResumePage />} />
        <Route path="/resume/:profileId/print" element={<ResumePrintPage />} />
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/lab/cyberpunk" element={<CyberpunkLabPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
