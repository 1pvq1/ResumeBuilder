import { useState } from "react";
import { useResumeEditorPreviewField } from "../ResumeEditorPreviewContext";

function normalizeTagValue(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function parseTagInput(value: string) {
  return value
    .split(/[,\n]/)
    .map((item) => normalizeTagValue(item))
    .filter(Boolean);
}

export default function TagValueEditor({
  label,
  items,
  emptyLabel,
  placeholder = "Type a tag and press Enter",
  onChange,
  previewTargetId,
}: {
  label: string;
  items: string[];
  emptyLabel: string;
  placeholder?: string;
  onChange: (items: string[]) => void;
  previewTargetId?: string;
}) {
  const [draftValue, setDraftValue] = useState("");
  const { onFocus, onBlur } = useResumeEditorPreviewField(previewTargetId);

  function addDraftValue() {
    const nextTags = parseTagInput(draftValue).filter(
      (tag) => !items.some((current) => current.toLowerCase() === tag.toLowerCase()),
    );

    if (!nextTags.length) {
      setDraftValue("");
      return;
    }

    onChange([...items, ...nextTags]);
    setDraftValue("");
  }

  return (
    <div className="pg-resume-editor__array pg-resume-editor__tag-editor">
      <div className="pg-resume-editor__section-header">
        <div className="o-stack">
          <h4>{label}</h4>
          <p className="p-resume-hero__meta">
            Add tags quickly with Enter or commas. Remove and re-add a tag if you want to change its order.
          </p>
        </div>
        <span className="pg-resume-editor__tag-count">{items.length} tag{items.length === 1 ? "" : "s"}</span>
      </div>

      <div className="pg-resume-editor__tag-entry">
        <div className="c-field-shell">
          <input
            className="c-field-shell__input"
            value={draftValue}
            placeholder={placeholder}
            onFocus={onFocus}
            onChange={(event) => setDraftValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                addDraftValue();
              }
            }}
            onBlur={(event) => {
              onBlur?.(event);
              if (draftValue.trim()) {
                addDraftValue();
              }
            }}
          />
        </div>
        <button type="button" className="c-button c-button--secondary" onClick={addDraftValue}>
          Add Tag
        </button>
      </div>

      {items.length ? (
        <div className="pg-resume-editor__tag-list" role="list" aria-label={label}>
          {items.map((item, index) => (
            <div key={`${label}-${item}-${index}`} className="pg-resume-editor__tag-chip" role="listitem">
              <span>{item}</span>
              <button
                type="button"
                className="pg-resume-editor__tag-chip-remove"
                aria-label={`Remove ${item}`}
                onClick={() => onChange(items.filter((_, currentIndex) => currentIndex !== index))}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="p-resume-hero__meta">{emptyLabel}</p>
      )}
    </div>
  );
}
