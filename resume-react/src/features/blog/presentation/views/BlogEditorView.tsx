import type { FormEvent } from "react";
import type { BlogMarkdownParseResult, BlogPostValidationErrors, BlogTemplate } from "../../domain/blogPost";
import MarkdownContent from "../../../../shared/ui/MarkdownContent";
import type { BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import "../../pages/blog.page.css";

export default function BlogEditorView({
  form,
  templates,
  selectedTemplateId,
  errors,
  previewVisible,
  preview,
  isNew,
  onMarkdownChange,
  onTemplateChange,
  onSubmit,
  onCancel,
  onTogglePreview,
}: {
  form: BlogEditorForm;
  templates: readonly BlogTemplate[];
  selectedTemplateId: string;
  errors: BlogPostValidationErrors;
  previewVisible: boolean;
  preview: BlogMarkdownParseResult;
  isNew: boolean;
  onMarkdownChange: (markdown: string) => void;
  onTemplateChange: (templateId: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  onTogglePreview: () => void;
}) {
  const metadata = preview.document?.metadata;

  return (
    <div className="o-container pg-blog">
      <form className="p-blog-editor" onSubmit={onSubmit}>
        <section className="c-card p-blog-editor__header">
          <div><span className="p-blog-meta">Author workspace</span><h1>{isNew ? "New Blog Post" : "Edit Blog Post"}</h1><p className="p-blog-meta">Metadata must be YAML frontmatter at the beginning of this Markdown document.</p></div>
          <div className="p-blog-detail-actions"><button type="button" className="c-button c-button--secondary" onClick={onTogglePreview}>{previewVisible ? "Hide preview" : "Preview"}</button><button type="button" className="c-button c-button--ghost" onClick={onCancel}>Cancel</button><button type="submit" className="c-button c-button--primary">Save post</button></div>
        </section>

        <section className="c-card p-blog-editor__fields">
          <label>
            Reference template
            <select className="c-field" value={selectedTemplateId} onChange={(event) => onTemplateChange(event.target.value)}>
              <option value="">Blank Markdown document</option>
              {templates.map((template) => <option key={template.id} value={template.id}>{template.label}</option>)}
            </select>
          </label>
          {selectedTemplateId ? <p className="p-blog-meta">{templates.find((template) => template.id === selectedTemplateId)?.description}</p> : null}
          <label>
            Markdown source
            <textarea className="c-field p-blog-editor__content" value={form.markdown} onChange={(event) => onMarkdownChange(event.target.value)} spellCheck={false} />
            {errors.markdown ? <span className="p-blog-field-error">{errors.markdown}</span> : null}
          </label>
        </section>

        {metadata ? <section className="c-card p-blog-editor__metadata-preview"><span className="p-blog-meta">Parsed metadata</span><dl><div><dt>Title</dt><dd>{metadata.title}</dd></div><div><dt>Date</dt><dd>{metadata.date}</dd></div><div><dt>Category</dt><dd>{metadata.categoryId}</dd></div><div><dt>Tags</dt><dd>{metadata.tags.join(", ") || "None"}</dd></div></dl></section> : <section className="c-card p-blog-editor__metadata-preview"><span className="p-blog-field-error">{preview.error ?? "Frontmatter is required."}</span></section>}

        {previewVisible && preview.document ? <article className="c-card p-blog-article"><span className="p-blog-meta">Preview</span><h1>{preview.document.metadata.title}</h1><p className="p-blog-meta">{preview.document.metadata.summary}</p><MarkdownContent content={preview.document.content} /></article> : null}
      </form>
    </div>
  );
}
