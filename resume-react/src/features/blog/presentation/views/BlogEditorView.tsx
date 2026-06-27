import { useState, type FormEvent } from "react";
import type { BlogMarkdownParseResult, BlogPostValidationErrors, BlogTemplate } from "../../domain/blogPost";
import MarkdownContent from "../../../../shared/ui/MarkdownContent";
import type { BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import BlogMarkdownLiveEditor from "../components/BlogMarkdownLiveEditor";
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
  const [metadataOpen, setMetadataOpen] = useState(false);

  return (
    <div className="o-container pg-blog">
      <form className="p-blog-editor" onSubmit={onSubmit}>
        <section className="c-card p-blog-editor__header">
          <div>
            <span className="p-blog-meta">Author workspace</span>
            <h1>{isNew ? "New Blog Post" : "Edit Blog Post"}</h1>
            <p className="p-blog-meta">Metadata must be YAML frontmatter at the beginning of this Markdown document.</p>
          </div>
          <div className="p-blog-detail-actions">
            <button type="button" className="c-button c-button--secondary" onClick={onTogglePreview}>{previewVisible ? "Hide preview" : "Preview"}</button>
            <button type="button" className="c-button c-button--secondary" onClick={() => setMetadataOpen(true)}>View metadata</button>
            <button type="button" className="c-button c-button--ghost" onClick={onCancel}>Cancel</button>
            <button type="submit" className="c-button c-button--primary">Save post</button>
          </div>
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
          <div className="p-blog-editor__composer">
            <div>
              <span className="p-blog-editor__label">Markdown source</span>
              <p className="p-blog-meta">
                {previewVisible
                  ? "Preview mode edits the focused line as Markdown and renders the surrounding lines."
                  : "Source mode edits the full Markdown document directly."}
              </p>
            </div>
            <BlogMarkdownLiveEditor
              markdown={form.markdown}
              livePreviewEnabled={previewVisible}
              error={errors.markdown}
              onChange={onMarkdownChange}
            />
          </div>
        </section>

        {previewVisible ? (
          <section className="p-blog-editor__preview-grid">
            <article className="c-card p-blog-article p-blog-editor__preview-card">
              <span className="p-blog-meta">Rendered article preview</span>
              {preview.document ? (
                <>
                  <h1>{preview.document.metadata.title}</h1>
                  <p className="p-blog-meta">{preview.document.metadata.summary}</p>
                  <MarkdownContent content={preview.document.content} />
                </>
              ) : (
                <p className="p-blog-field-error">{preview.error ?? "Frontmatter is required before rendering the article preview."}</p>
              )}
            </article>
          </section>
        ) : null}
      </form>
      {metadataOpen ? (
        <ParsedMetadataDialog
          preview={preview}
          onClose={() => setMetadataOpen(false)}
        />
      ) : null}
    </div>
  );
}

function ParsedMetadataDialog({ preview, onClose }: { readonly preview: BlogMarkdownParseResult; readonly onClose: () => void }) {
  const metadata = preview.document?.metadata;

  return (
    <div className="p-blog-editor__modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="c-card p-blog-editor__metadata-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-metadata-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="p-blog-editor__modal-header">
          <div>
            <span className="p-blog-meta">Parsed Metadata</span>
            <h2 id="blog-metadata-dialog-title">Current Markdown frontmatter</h2>
          </div>
          <button type="button" className="c-button c-button--ghost" onClick={onClose}>Close</button>
        </div>
        {metadata ? (
          <dl className="p-blog-editor__metadata-list">
            <div><dt>Title</dt><dd>{metadata.title}</dd></div>
            <div><dt>Summary</dt><dd>{metadata.summary}</dd></div>
            <div><dt>Date</dt><dd>{metadata.date}</dd></div>
            <div><dt>Category</dt><dd>{metadata.categoryId}</dd></div>
            <div><dt>Tags</dt><dd>{metadata.tags.join(", ") || "None"}</dd></div>
            <div><dt>Cover image</dt><dd>{metadata.coverImage || "None"}</dd></div>
          </dl>
        ) : (
          <p className="p-blog-field-error">{preview.error ?? "Frontmatter is required."}</p>
        )}
      </section>
    </div>
  );
}
