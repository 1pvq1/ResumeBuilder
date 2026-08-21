const glyphPaths = {
  settings: (
    <>
      <circle cx="12" cy="12" r="3.1" />
      <path d="M12 2.5v2.1M12 19.4v2.1M21.5 12h-2.1M4.6 12H2.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5M18.7 18.7l-1.5-1.5M6.8 6.8 5.3 5.3" />
    </>
  ),
  user: <path d="M12 12.1a4.1 4.1 0 1 0-4.1-4.1 4.1 4.1 0 0 0 4.1 4.1Zm0 1.8c-4.2 0-7.6 2.2-7.6 4.9V20h15.2v-1.2c0-2.7-3.4-4.9-7.6-4.9Z" />,
  map: <path d="M12 2.7 5.1 5.6V20l6.9-2.9 6.9 2.9V5.6Zm0 2.2 4.8 2v9.7l-4.8-2ZM7.2 6.9l2.7-1.1v9.7l-2.7 1.1Z" />,
  search: (
    <>
      <circle cx="10.4" cy="10.4" r="4.6" />
      <path d="m13.8 13.8 4.2 4.2" />
    </>
  ),
  inventory: <path d="M5 6.5 12 3l7 3.5v10.8L12 21l-7-3.7Zm2.1 1.3v8.2l4 2.1v-8.2Zm9.8 0-4 2.1v8.2l4-2.1Z" />,
  warning: <path d="M12 4.1 21 19.6H3Zm0 4.1v5.4M12 16.7h.1" />,
  target: (
    <>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 1.9v2.4M12 19.7v2.4M22.1 12h-2.4M4.3 12H1.9" />
    </>
  ),
  shield: <path d="M12 3.2 5.4 5.6v4.7c0 4.6 2.8 7.8 6.6 10.5 3.8-2.7 6.6-5.9 6.6-10.5V5.6Z" />,
  bolt: <path d="m13.3 2.9-7 10h4.4L9.9 21l7.8-10.7h-4.4l.9-7.4Z" />,
  network: <path d="M6 8.1h4v3.7H6Zm8 0h4v3.7h-4ZM10 14h4v3.7h-4ZM12 8.1v-2M10 9.9H8M16 9.9h-2M12 14v-2.2" />,
  cloud: <path d="M8.1 18.6h8.1a4 4 0 1 0-.6-8 5.3 5.3 0 0 0-10-1.6A3.9 3.9 0 0 0 8.1 18.6Z" />,
  code: <path d="m9.2 7.2-4.4 4.8 4.4 4.8M14.8 7.2l4.4 4.8-4.4 4.8M13.2 5.7l-2.4 12.6" />,
  mail: (
    <>
      <rect x="3.4" y="5.8" width="17.2" height="12.4" rx="1.8" />
      <path d="m4.6 7 7.4 6 7.4-6" />
    </>
  ),
  phone: <path d="M8 4.3h2.7l1 3.5-1.6 1.4a13.2 13.2 0 0 0 4.7 4.7l1.4-1.6 3.5 1V16c0 .7-.5 1.3-1.2 1.4l-1.4.2a13.7 13.7 0 0 1-10.7-10.7L5 5.5C5 4.8 5.6 4.3 6.3 4.3H8Z" />,
  link: (
    <>
      <path d="M10 14.1 14.1 10" />
      <path d="M8.1 15.9H6.9a3.6 3.6 0 1 1 0-7.2h3.4" />
      <path d="M15.9 8.1h1.2a3.6 3.6 0 1 1 0 7.2h-3.4" />
    </>
  ),
  check: <path d="m5.4 12.4 4.2 4.3 9-9.4" />,
  info: (
    <>
      <circle cx="12" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      <path d="M12 10v6" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  error: <path d="M7 7l10 10M17 7 7 17" />,
  plus: <path d="M12 5v14M5 12h14" />,
  chevronLeft: <path d="m14.5 5-7 7 7 7" />,
  chevronRight: <path d="m9.5 5 7 7-7 7" />,
} as const;

export type CyberpunkGlyphName = keyof typeof glyphPaths;

export default function CyberpunkGlyph({
  name,
  className = "",
}: {
  name: CyberpunkGlyphName;
  className?: string;
}) {
  return (
    <span className={`c-glyph ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="c-glyph__svg" fill="none" stroke="currentColor" strokeWidth="1.6">
        {glyphPaths[name]}
      </svg>
    </span>
  );
}
