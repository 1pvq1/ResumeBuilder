import Glyph, { type GlyphName } from "../primitives/Glyph";

const kindGlyphs: Record<"success" | "info" | "warning" | "error", GlyphName> = {
  success: "check",
  info: "info",
  warning: "warning",
  error: "error",
};

export default function Notice({
  kind,
  title,
  message,
}: {
  kind: "success" | "info" | "warning" | "error";
  title: string;
  message: string;
}) {
  return (
    <article className={`c-notice c-notice--${kind}`}>
      <Glyph name={kindGlyphs[kind]} className="c-notice__glyph" />
      <div className="c-notice__content">
        <strong className="c-notice__title">{title}</strong>
        <p className="c-notice__message">{message}</p>
      </div>
      <button type="button" className="c-notice__dismiss" aria-label="Dismiss notification">
        ×
      </button>
    </article>
  );
}
