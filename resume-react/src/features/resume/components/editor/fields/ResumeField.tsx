import { useResumeEditorPreviewField } from "../useResumeEditorPreviewField";

export default function ResumeField({
  label,
  value,
  onChange,
  placeholder,
  previewTargetId,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  previewTargetId?: string;
}) {
  const { onFocus, onBlur } = useResumeEditorPreviewField(previewTargetId);

  return (
    <label className="pg-resume-editor__field">
      <span className="pg-resume-editor__field-label">{label}</span>
      <div className="c-field-shell">
        <input
          className="c-field-shell__input"
          value={value}
          placeholder={placeholder}
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </label>
  );
}
