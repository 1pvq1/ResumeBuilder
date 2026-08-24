import { useCallback, useState } from "react";
import type { BlogMarkdownParseResult, BlogPostValidationErrors, BlogTemplate } from "../../domain/blogPost";
import type { BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import BlogEditorWorkspace from "../components/BlogEditorWorkspace";
import ParsedMetadataDialog from "../components/ParsedMetadataDialog";
import "../../pages/blog.page.css";

export default function BlogEditorView({
  form,
  templates,
  selectedTemplateId,
  errors,
  preview,
  previewUpdating,
  dirty,
  isNew,
  onMarkdownChange,
  onTemplateChange,
  onSave,
  onCancel,
}: {
  readonly form: BlogEditorForm;
  readonly templates: readonly BlogTemplate[];
  readonly selectedTemplateId: string;
  readonly errors: BlogPostValidationErrors;
  readonly preview: BlogMarkdownParseResult;
  readonly previewUpdating: boolean;
  readonly dirty: boolean;
  readonly isNew: boolean;
  readonly onMarkdownChange: (markdown: string) => void;
  readonly onTemplateChange: (templateId: string) => void;
  readonly onSave: () => void;
  readonly onCancel: () => void;
}) {
  const [metadataOpen, setMetadataOpen] = useState(false);
  const closeMetadata = useCallback(() => setMetadataOpen(false), []);
  const selectedTemplate = templates.find((template) => template.id === selectedTemplateId);

  return (
    <div className="o-container pg-blog pg-blog--editor">
      <form className="p-blog-editor" onSubmit={(event) => { event.preventDefault(); onSave(); }}>
        <section className="c-card p-blog-editor__header">
          <div>
            <span className="p-blog-meta">Author workspace</span>
            <h1>{isNew ? "New Blog Post" : "Edit Blog Post"}</h1>
            <p className="p-blog-meta">Write one Markdown document with YAML frontmatter. The adjacent preview updates as you work.</p>
          </div>
          <div className="p-blog-detail-actions">
            <button type="button" className="c-button c-button--secondary" onClick={() => setMetadataOpen(true)}>View metadata</button>
            <button type="button" className="c-button c-button--ghost" onClick={onCancel}>Cancel</button>
            <button type="submit" className="c-button c-button--primary">Save post</button>
          </div>
        </section>

        <section className="c-card p-blog-editor__context">
          <label>
            Reference template
            <select className="c-field" value={selectedTemplateId} onChange={(event) => onTemplateChange(event.target.value)}>
              <option value="">Blank Markdown document</option>
              {templates.map((template) => <option key={template.id} value={template.id}>{template.label}</option>)}
            </select>
          </label>
          <div className="p-blog-editor__context-copy">
            <span className="p-blog-editor__label">Workspace tips</span>
            <p className="p-blog-meta">{selectedTemplate?.description ?? "Use the toolbar for common Markdown formatting. Press Ctrl/Command + S to save."}</p>
          </div>
        </section>

        <BlogEditorWorkspace
          markdown={form.markdown}
          preview={preview}
          previewUpdating={previewUpdating}
          error={errors.markdown}
          dirty={dirty}
          onMarkdownChange={onMarkdownChange}
          onSave={onSave}
        />
      </form>
      {metadataOpen ? <ParsedMetadataDialog preview={preview} onClose={closeMetadata} /> : null}
    </div>
  );
}
