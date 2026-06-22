import type { FormEvent } from "react";
import type { BlogCategory, BlogPostValidationErrors } from "../../domain/blogPost";
import MarkdownContent from "../../../../shared/ui/MarkdownContent";
import type { BlogEditorForm } from "../viewmodels/BlogEditorViewModel";
import "../../pages/blog.page.css";

export default function BlogEditorView({
  form,
  categories,
  errors,
  previewVisible,
  isNew,
  onChange,
  onSubmit,
  onCancel,
  onTogglePreview,
}: {
  form: BlogEditorForm;
  categories: readonly BlogCategory[];
  errors: BlogPostValidationErrors;
  previewVisible: boolean;
  isNew: boolean;
  onChange: <K extends keyof BlogEditorForm>(key: K, value: BlogEditorForm[K]) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  onTogglePreview: () => void;
}) {
  return (
    <div className="o-container pg-blog">
      <form className="p-blog-editor" onSubmit={onSubmit}>
        <section className="c-card p-blog-editor__header"><div><span className="p-blog-meta">Author workspace</span><h1>{isNew ? "New Blog Post" : "Edit Blog Post"}</h1></div><div className="p-blog-detail-actions"><button type="button" className="c-button c-button--secondary" onClick={onTogglePreview}>{previewVisible ? "Hide preview" : "Preview"}</button><button type="button" className="c-button c-button--ghost" onClick={onCancel}>Cancel</button><button type="submit" className="c-button c-button--primary">Save post</button></div></section>
        <section className="c-card p-blog-editor__fields">
          <label>Title<input className="c-field" value={form.title} onChange={(event) => onChange("title", event.target.value)} />{errors.title ? <span className="p-blog-field-error">{errors.title}</span> : null}</label>
          <label>Summary<textarea className="c-field" value={form.summary} onChange={(event) => onChange("summary", event.target.value)} />{errors.summary ? <span className="p-blog-field-error">{errors.summary}</span> : null}</label>
          <div className="p-blog-editor__metadata"><label>Published date<input className="c-field" type="date" value={form.date} onChange={(event) => onChange("date", event.target.value)} />{errors.date ? <span className="p-blog-field-error">{errors.date}</span> : null}</label><label>Category<select className="c-field" value={form.categoryId} onChange={(event) => onChange("categoryId", event.target.value)}>{categories.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}</select>{errors.categoryId ? <span className="p-blog-field-error">{errors.categoryId}</span> : null}</label></div>
          <label>Tags <span className="p-blog-meta">(comma-separated)</span><input className="c-field" value={form.tags} onChange={(event) => onChange("tags", event.target.value)} placeholder="React, Architecture" /></label>
          <label>Cover image URL <span className="p-blog-meta">(optional)</span><input className="c-field" value={form.coverImage} onChange={(event) => onChange("coverImage", event.target.value)} /></label>
          <label>Markdown content<textarea className="c-field p-blog-editor__content" value={form.content} onChange={(event) => onChange("content", event.target.value)} />{errors.content ? <span className="p-blog-field-error">{errors.content}</span> : null}</label>
        </section>
        {previewVisible ? <article className="c-card p-blog-article"><span className="p-blog-meta">Preview</span><h1>{form.title || "Untitled post"}</h1><p className="p-blog-meta">{form.summary}</p><MarkdownContent content={form.content || "Write Markdown to preview it here."} /></article> : null}
      </form>
    </div>
  );
}
