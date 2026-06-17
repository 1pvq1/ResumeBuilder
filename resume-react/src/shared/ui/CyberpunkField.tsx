import CyberpunkGlyph, { type CyberpunkGlyphName } from "./CyberpunkGlyph";

export default function CyberpunkField({
  placeholder,
  value,
  icon,
  multiline = false,
}: {
  placeholder?: string;
  value?: string;
  icon?: CyberpunkGlyphName;
  multiline?: boolean;
}) {
  return (
    <label className={`c-field-shell ${multiline ? "c-field-shell--multiline" : ""}`.trim()}>
      {icon ? (
        <span className="c-field-shell__icon">
          <CyberpunkGlyph name={icon} />
        </span>
      ) : null}
      {multiline ? (
        <textarea className="c-field-shell__input c-field-shell__textarea" placeholder={placeholder} defaultValue={value} />
      ) : (
        <input className="c-field-shell__input" placeholder={placeholder} defaultValue={value} />
      )}
      <span className="c-field-shell__signals" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </label>
  );
}
