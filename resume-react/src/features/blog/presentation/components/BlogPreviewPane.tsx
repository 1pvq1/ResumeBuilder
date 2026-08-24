import { safeMarkdownUrl } from "../../../../shared/lib/markdownUrls";
import MarkdownContent from "../../../../shared/ui/MarkdownContent";
import type { BlogMarkdownParseResult } from "../../domain/blogPost";

export default function BlogPreviewPane({ preview, updating }: {
  readonly preview: BlogMarkdownParseResult;
  readonly updating: boolean;
}) {
  const document = preview.document;

  return (
    <article className="p-blog-editor-preview p-blog-article" aria-busy={updating} aria-live="polite">
      {updating ? <span className="p-blog-editor-preview__updating">Updating preview…</span> : null}
      {document ? (
        <>
          <header className="p-blog-editor-preview__header">
            <span className="p-blog-meta">Rendered article preview</span>
            <h1>{document.metadata.title}</h1>
            <p className="p-blog-editor-preview__summary">{document.metadata.summary}</p>
            <p className="p-blog-meta">
              {document.metadata.date} · {document.metadata.categoryId}
              {document.metadata.tags.length ? ` · ${document.metadata.tags.join(" · ")}` : ""}
            </p>
          </header>
          {document.metadata.coverImage && safeMarkdownUrl(document.metadata.coverImage) ? <img className="p-blog-editor-preview__cover" src={safeMarkdownUrl(document.metadata.coverImage)} alt="" /> : null}
          <MarkdownContent content={document.content} />
        </>
      ) : (
        <div className="p-blog-editor-preview__empty" role="status">
          <span className="p-blog-meta">Preview unavailable</span>
          <h2>Complete the Markdown document</h2>
          <p className="p-blog-field-error">{preview.error ?? "Frontmatter is required before rendering the article preview."}</p>
        </div>
      )}
    </article>
  );
}
