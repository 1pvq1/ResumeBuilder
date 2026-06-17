import type { CSSProperties } from "react";

export default function CyberpunkAvatarFrame({
  src,
  alt,
  size = "112px",
}: {
  src: string;
  alt: string;
  size?: string;
}) {
  return (
    <div className="c-avatar-frame" style={{ "--avatar-size": size } as CSSProperties}>
      <div className="c-avatar-frame__shell">
        <img src={src} alt={alt} className="c-avatar-frame__image" />
      </div>
      <span className="c-avatar-frame__scan" aria-hidden="true" />
    </div>
  );
}
