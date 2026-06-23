import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useBlogContentSource } from "../../../../app/BlogContentSourceProvider";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import type { BlogModule } from "../../application/BlogModule";
import BlogManagementView from "../views/BlogManagementView";
import { canAccessBlogAuthoring } from "../viewmodels/blogAuthoringAccess";

export default function BlogManagementRoute({ module }: { module: BlogModule }) {
  const navigate = useNavigate();
  useBlogContentSource();
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const canEdit = canAccessBlogAuthoring(appMode, isEditModeAvailable);
  const [, setRevision] = useState(0);
  const posts = module.queries.list();
  const categories = module.queries.listCategories();
  if (!canEdit) return <Navigate to="/blog" replace />;

  function handleDelete(id: string) {
    if (typeof window !== "undefined" && !window.confirm("Delete this blog post?")) return;
    module.commands.delete(id);
    setRevision((current) => current + 1);
    navigate("/blog/manage", { replace: true });
  }

  return <BlogManagementView posts={posts} categories={categories} onDelete={handleDelete} />;
}
