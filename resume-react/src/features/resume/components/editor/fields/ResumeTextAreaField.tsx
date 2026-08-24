import { useResumeEditorPreviewField } from "../useResumeEditorPreviewField";

export default function ResumeTextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  previewTargetId,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  previewTargetId?: string;
}) {
  const { onFocus, onBlur } = useResumeEditorPreviewField(previewTargetId);

  return (
    <label className="pg-resume-editor__field">
      <span className="pg-resume-editor__field-label">{label}</span>
      <div className="c-field-shell c-field-shell--multiline">
        <textarea
          className="c-field-shell__input c-field-shell__textarea"
          value={value}
          rows={rows}
          placeholder={placeholder}
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </label>
  );
}
