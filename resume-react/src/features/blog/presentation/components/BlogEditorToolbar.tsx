import type { MarkdownFormatCommand } from "../../../../shared/lib/markdownFormatting";

const FORMAT_ACTIONS: ReadonlyArray<{ readonly command: MarkdownFormatCommand; readonly label: string; readonly shortLabel: string }> = [
  { command: "heading", label: "Heading level 2", shortLabel: "H2" },
  { command: "bold", label: "Bold", shortLabel: "B" },
  { command: "italic", label: "Italic", shortLabel: "I" },
  { command: "link", label: "Link", shortLabel: "Link" },
  { command: "quote", label: "Block quote", shortLabel: "Quote" },
  { command: "bullet-list", label: "Bulleted list", shortLabel: "Bullets" },
  { command: "ordered-list", label: "Numbered list", shortLabel: "Numbers" },
  { command: "task-list", label: "Task list", shortLabel: "Tasks" },
  { command: "inline-code", label: "Inline code", shortLabel: "Code" },
  { command: "code-block", label: "Code block", shortLabel: "Block" },
];

export default function BlogEditorToolbar({ onFormat, onUndo, onRedo }: {
  readonly onFormat: (command: MarkdownFormatCommand) => void;
  readonly onUndo: () => void;
  readonly onRedo: () => void;
}) {
  return (
    <div className="p-blog-editor-toolbar" role="toolbar" aria-label="Markdown formatting">
      <div className="p-blog-editor-toolbar__group">
        <button type="button" aria-label="Undo" title="Undo (Ctrl/Command + Z)" onClick={onUndo}>Undo</button>
        <button type="button" aria-label="Redo" title="Redo (Ctrl/Command + Shift + Z)" onClick={onRedo}>Redo</button>
      </div>
      <span className="p-blog-editor-toolbar__divider" aria-hidden="true" />
      <div className="p-blog-editor-toolbar__group">
        {FORMAT_ACTIONS.map((action) => (
          <button
            type="button"
            key={action.command}
            aria-label={action.label}
            title={action.label}
            onClick={() => onFormat(action.command)}
          >
            {action.shortLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
