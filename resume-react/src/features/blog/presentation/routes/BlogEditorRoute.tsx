import { useMemo, useState, type FormEvent } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import type { BlogModule } from "../../application/BlogModule";
import type { BlogPostValidationErrors } from "../../domain/blogPost";
import BlogEditorView from "../views/BlogEditorView";
import { BlogEditorViewModel, type BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import { canAccessBlogAuthoring } from "../viewmodels/blogAuthoringAccess";

export default function BlogEditorRoute({ module, isNew }: { module: BlogModule; isNew: boolean }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const viewModel = useMemo(() => new BlogEditorViewModel(module.queries, module.commands), [module]);
  const existingPost = useMemo(() => viewModel.load(isNew ? undefined : postId), [isNew, postId, viewModel]);
  const [form, setForm] = useState<BlogEditorForm>(() => viewModel.toForm(existingPost));
  const [errors, setErrors] = useState<BlogPostValidationErrors>({});
  const [previewVisible, setPreviewVisible] = useState(false);
  const canEdit = canAccessBlogAuthoring(appMode, isEditModeAvailable);

  if (!canEdit) return <Navigate to="/blog" replace />;
  if (!isNew && !existingPost) return <Navigate to="/blog/manage" replace />;

  function change<K extends keyof BlogEditorForm>(key: K, value: BlogEditorForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = viewModel.save(isNew ? undefined : postId, form);
    if (!result.post) {
      setErrors(result.errors);
      return;
    }
    navigate(`/blog/${result.post.slug}`);
  }

  return <BlogEditorView
    form={form}
    categories={viewModel.categories()}
    errors={errors}
    previewVisible={previewVisible}
    isNew={isNew}
    onChange={change}
    onSubmit={submit}
    onCancel={() => navigate("/blog/manage")}
    onTogglePreview={() => setPreviewVisible((visible) => !visible)}
  />;
}
