import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useBlogContentSource } from "../providers/BlogContentSourceProvider";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import type { BlogPostValidationErrors } from "../../domain/blogPost";
import BlogEditorView from "../views/BlogEditorView";
import { BlogEditorViewModel, type BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import { canAccessBlogAuthoring } from "../viewmodels/blogAuthoringAccess";
import { browserName, useEditLease } from "../../../../app/storage/useEditLease";
import { getSharedContentClient } from "../../../../app/storage/SharedContentClient";
import "../../../resume/styles/shared-edit.pattern.css";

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
  const editLease = useEditLease(`blog:${postId ?? "new"}`, async () => {
    if (isDirty) {
      const result = viewModel.save(isNew ? undefined : postId, form);
      if (!result.post) throw new Error("Save this blog post before handing it to another browser.");
      setIsDirty(false);
    }
    await getSharedContentClient()?.flush("blog-posts:v2");
  }, () => window.location.reload());

  useEffect(() => {
    const reload = () => { setForm(viewModel.toForm(viewModel.load(isNew ? undefined : postId))); setIsDirty(false); };
    window.addEventListener("shared-content-handoff", reload);
    return () => window.removeEventListener("shared-content-handoff", reload);
  }, [viewModel, isNew, postId]);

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

  async function save() {
    const result = viewModel.save(isNew ? undefined : postId, form);
    if (!result.post) {
      setErrors(result.errors);
      return;
    }
    try { await getSharedContentClient()?.flush("blog-posts:v2"); }
    catch (error) { setErrors({ markdown: (error as Error).message }); return; }
    setIsDirty(false);
    navigate(`/blog/${result.post.slug}`);
  }

  function cancel() {
    if (isDirty && typeof window !== "undefined" && !window.confirm("Discard unsaved Blog changes?")) return;
    navigate("/blog/manage");
  }

  return <div className="resume-shared-edit-session">
    <div className="resume-shared-edit-session__controls" role="group" aria-label="Open this editor in another browser">
      {isNew ? <span>Save this post to open it in another browser.</span> : editLease.browsers.map((browser) => <button key={browser.id} type="button" className="c-button c-button--secondary" disabled={!editLease.canEdit || editLease.busy} onClick={() => void editLease.openInBrowser(browser.id)}>Open in {browser.name}</button>)}
      {editLease.error ? <span role="alert">{editLease.error}</span> : null}
    </div>
    <div inert={!editLease.canEdit}><BlogEditorView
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
    onSave={() => void save()}
    onCancel={cancel}
  /></div>
    {!editLease.canEdit && editLease.otherBrowser ? <div className="resume-shared-edit-session__overlay" role="status"><span>The content being edited is currently open in {editLease.otherBrowser}. To avoid conflicts, {browserName()} is now in read-only mode.{editLease.error ? <><br />{editLease.error}</> : null}</span></div> : null}
  </div>;
}
