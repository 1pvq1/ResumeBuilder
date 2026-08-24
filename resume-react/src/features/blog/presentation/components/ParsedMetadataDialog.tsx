import { useEffect, useRef } from "react";
import type { BlogMarkdownParseResult } from "../../domain/blogPost";

export default function ParsedMetadataDialog({ preview, onClose }: {
  readonly preview: BlogMarkdownParseResult;
  readonly onClose: () => void;
}) {
  const dialogRef = useRef<HTMLElement | null>(null);
  const metadata = preview.document?.metadata;

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])") ?? []);
    focusable()[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const controls = focusable();
      if (!controls.length) return;
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className="p-blog-editor__modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        ref={dialogRef}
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
