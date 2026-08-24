import { useEffect, useRef, useState } from "react";
import { countMarkdownWords, type MarkdownFormatCommand } from "../../../../shared/lib/markdownFormatting";
import MarkdownSourceEditor, {
  type MarkdownEditorStatus,
  type MarkdownSourceEditorHandle,
} from "../../../../shared/ui/MarkdownSourceEditor";
import type { BlogMarkdownParseResult } from "../../domain/blogPost";
import BlogEditorToolbar from "./BlogEditorToolbar";
import BlogPreviewPane from "./BlogPreviewPane";

const COMPACT_WORKSPACE_QUERY = "(max-width: 64rem)";

export default function BlogEditorWorkspace({
  markdown,
  preview,
  previewUpdating,
  error,
  dirty,
  onMarkdownChange,
  onSave,
}: {
  readonly markdown: string;
  readonly preview: BlogMarkdownParseResult;
  readonly previewUpdating: boolean;
  readonly error?: string;
  readonly dirty: boolean;
  readonly onMarkdownChange: (markdown: string) => void;
  readonly onSave: () => void;
}) {
  const editorRef = useRef<MarkdownSourceEditorHandle | null>(null);
  const [mobilePanel, setMobilePanel] = useState<"editor" | "preview">("editor");
  const [compact, setCompact] = useState(false);
  const [editorStatus, setEditorStatus] = useState<MarkdownEditorStatus>({ line: 1, column: 1, selectionLength: 0 });
  const validationState = preview.document ? "valid" : "invalid";
  const wordCount = countMarkdownWords(preview.document?.content ?? markdown);

  useEffect(() => {
    const media = window.matchMedia(COMPACT_WORKSPACE_QUERY);
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  function format(command: MarkdownFormatCommand) {
    editorRef.current?.applyFormat(command);
  }

  return (
    <section className="p-blog-editor-workspace" aria-label="Blog Markdown workspace">
      <div className="p-blog-editor-workspace__mobile-tabs" role="tablist" aria-label="Editor workspace view">
        <button
          type="button"
          role="tab"
          id="blog-editor-tab"
          aria-controls="blog-editor-panel"
          aria-selected={mobilePanel === "editor"}
          className={mobilePanel === "editor" ? "is-active" : undefined}
          onClick={() => setMobilePanel("editor")}
        >
          Editor
        </button>
        <button
          type="button"
          role="tab"
          id="blog-preview-tab"
          aria-controls="blog-preview-panel"
          aria-selected={mobilePanel === "preview"}
          className={mobilePanel === "preview" ? "is-active" : undefined}
          onClick={() => setMobilePanel("preview")}
        >
          Preview
        </button>
      </div>

      <div className="p-blog-editor-workspace__panes">
        <section
          className="p-blog-editor-pane p-blog-editor-pane--source"
          id="blog-editor-panel"
          role="tabpanel"
          aria-labelledby="blog-editor-tab"
          hidden={compact && mobilePanel !== "editor"}
        >
          <header className="p-blog-editor-pane__header">
            <div>
              <span className="p-blog-editor__label">Markdown source</span>
              <p className="p-blog-meta">The active line exposes Markdown syntax; surrounding lines use live-preview styling.</p>
            </div>
            <span className={`p-blog-editor__validity is-${validationState}`}>{validationState === "valid" ? "Valid document" : "Needs attention"}</span>
          </header>
          <BlogEditorToolbar
            onFormat={format}
            onUndo={() => editorRef.current?.undo()}
            onRedo={() => editorRef.current?.redo()}
          />
          <div className="p-blog-editor-pane__body p-blog-editor-pane__body--source">
            <MarkdownSourceEditor
              ref={editorRef}
              value={markdown}
              onChange={onMarkdownChange}
              ariaLabel="Markdown source"
              validationState={validationState}
              onSelectionChange={setEditorStatus}
              onSaveRequest={onSave}
            />
          </div>
          <footer className="p-blog-editor-status" aria-live="polite">
            <span>{dirty ? "Unsaved changes" : "All changes saved"}</span>
            <span>{wordCount} {wordCount === 1 ? "word" : "words"}</span>
            <span>Ln {editorStatus.line}, Col {editorStatus.column}</span>
            {editorStatus.selectionLength ? <span>{editorStatus.selectionLength} selected</span> : null}
          </footer>
          {error ? <p className="p-blog-field-error p-blog-editor__source-error">{error}</p> : null}
        </section>

        <section
          className="p-blog-editor-pane p-blog-editor-pane--preview"
          id="blog-preview-panel"
          role="tabpanel"
          aria-labelledby="blog-preview-tab"
          hidden={compact && mobilePanel !== "preview"}
        >
          <header className="p-blog-editor-pane__header">
            <div>
              <span className="p-blog-editor__label">Live preview</span>
              <p className="p-blog-meta">The complete article renders from validated frontmatter and Markdown.</p>
            </div>
            {previewUpdating ? <span className="p-blog-editor__validity">Rendering…</span> : null}
          </header>
          <div className="p-blog-editor-pane__body p-blog-editor-pane__body--preview">
            <BlogPreviewPane preview={preview} updating={previewUpdating} />
          </div>
        </section>
      </div>
    </section>
  );
}
