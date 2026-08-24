import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useBlogContentSource } from "../providers/BlogContentSourceProvider";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import type { BlogPostValidationErrors } from "../../domain/blogPost";
import BlogEditorView from "../views/BlogEditorView";
import { BlogEditorViewModel, type BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import { canAccessBlogAuthoring } from "../viewmodels/blogAuthoringAccess";

export default function BlogEditorRoute({ isNew }: { isNew: boolean }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { module } = useBlogContentSource();
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const viewModel = useMemo(() => new BlogEditorViewModel(module.queries, module.commands, module.parser, module.templates, module.clock), [module]);
  const existingPost = useMemo(() => viewModel.load(isNew ? undefined : postId), [isNew, postId, viewModel]);
  const [form, setForm] = useState<BlogEditorForm>(() => viewModel.toForm(existingPost));
  const [errors, setErrors] = useState<BlogPostValidationErrors>({});
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const deferredMarkdown = useDeferredValue(form.markdown);
  const preview = useMemo(() => viewModel.preview(deferredMarkdown), [deferredMarkdown, viewModel]);
  const canEdit = canAccessBlogAuthoring(appMode, isEditModeAvailable);

  useEffect(() => {
    if (!isDirty) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    function handleDocumentClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!target || target.target === "_blank") return;
      const destination = new URL(target.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.href === window.location.href) return;
      if (window.confirm("Discard unsaved Blog changes and leave this editor?")) return;
      event.preventDefault();
      event.stopPropagation();
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [isDirty]);

  if (!canEdit) return <Navigate to="/blog" replace />;
  if (!isNew && (!existingPost || existingPost.origin === "official")) return <Navigate to="/blog/manage" replace />;

  function change(markdown: string) {
    setForm({ markdown });
    setIsDirty(true);
    setErrors({});
  }

  function selectTemplate(templateId: string) {
    const template = templateId ? viewModel.findTemplate(templateId) : null;
    if (isDirty && typeof window !== "undefined" && !window.confirm("Replace unsaved Markdown with this template?")) return;
    setForm(template ? { markdown: template.markdown } : viewModel.toForm(null));
    setSelectedTemplateId(templateId);
    setIsDirty(true);
    setErrors({});
  }

  function save() {
    const result = viewModel.save(isNew ? undefined : postId, form);
    if (!result.post) {
      setErrors(result.errors);
      return;
    }
    setIsDirty(false);
    navigate(`/blog/${result.post.slug}`);
  }

  function cancel() {
    if (isDirty && typeof window !== "undefined" && !window.confirm("Discard unsaved Blog changes?")) return;
    navigate("/blog/manage");
  }

  return <BlogEditorView
    form={form}
    templates={viewModel.listTemplates()}
    selectedTemplateId={selectedTemplateId}
    errors={errors}
    preview={preview}
    previewUpdating={deferredMarkdown !== form.markdown}
    dirty={isDirty}
    isNew={isNew}
    onMarkdownChange={change}
    onTemplateChange={selectTemplate}
    onSave={save}
    onCancel={cancel}
  />;
}
