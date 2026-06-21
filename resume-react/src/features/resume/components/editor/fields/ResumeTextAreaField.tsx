export default function ResumeTextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="pg-resume-editor__field">
      <span className="pg-resume-editor__field-label">{label}</span>
      <div className="c-field-shell c-field-shell--multiline">
        <textarea
          className="c-field-shell__input c-field-shell__textarea"
          value={value}
          rows={rows}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </label>
  );
}
