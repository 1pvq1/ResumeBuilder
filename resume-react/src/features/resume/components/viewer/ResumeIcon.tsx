import type { ReactNode } from "react";
import type { ResumeIconProvider } from "../../../../content/types";
import CyberpunkGlyph, { type CyberpunkGlyphName } from "../../../../shared/ui/CyberpunkGlyph";

export type ResumeSemanticIconId =
  | "aboutProfile"
  | "skills"
  | "skillTags"
  | "projects"
  | "projectTech"
  | "experience"
  | "education"
  | "certificates"
  | "mail"
  | "phone"
  | "link"
  | "frontend"
  | "backend"
  | "mobile"
  | "database"
  | "cloud"
  | "security"
  | "testing"
  | "tooling"
  | "platform"
  | "genericTag";

const localIconMap: Record<ResumeSemanticIconId, CyberpunkGlyphName> = {
  aboutProfile: "user",
  skills: "bolt",
  skillTags: "target",
  projects: "inventory",
  projectTech: "code",
  experience: "network",
  education: "map",
  certificates: "check",
  mail: "mail",
  phone: "phone",
  link: "link",
  frontend: "code",
  backend: "bolt",
  mobile: "phone",
  database: "inventory",
  cloud: "cloud",
  security: "shield",
  testing: "check",
  tooling: "settings",
  platform: "network",
  genericTag: "target",
};

const lucideIconPaths: Record<ResumeSemanticIconId, ReactNode> = {
  aboutProfile: <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
  skills: <><path d="m14 7 3 3-7.5 7.5H6.5V14Z" /><path d="m12 9 3 3" /><path d="M4 20h16" /></>,
  skillTags: <><path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0L3 13.1V3h10.1l7.5 7.5a2 2 0 0 1 0 2.9Z" /><circle cx="8.5" cy="8.5" r="1" /></>,
  projects: <><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5Z" /><path d="M12 12 3 7.5M12 12l9-4.5M12 12v9" /></>,
  projectTech: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /><path d="m14.5 4-5 16" /></>,
  experience: <><path d="M4 19V8" /><path d="M12 19V5" /><path d="M20 19v-6" /><path d="M2 19h20" /></>,
  education: <><path d="m2 8 10-5 10 5-10 5Z" /><path d="M6 10.5V16l6 3 6-3v-5.5" /></>,
  certificates: <><path d="M12 15V3" /><path d="m8 7 4-4 4 4" /><rect x="4" y="15" width="16" height="6" rx="1.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.7 9.8a16 16 0 0 0 6.5 6.5l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5A2 2 0 0 1 22 16.9Z" />,
  link: <><path d="M10 14 8 16a3 3 0 0 1-4-4l2-2a3 3 0 0 1 4 0" /><path d="M14 10l2-2a3 3 0 0 1 4 4l-2 2a3 3 0 0 1-4 0" /><path d="M8 12h8" /></>,
  frontend: <><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><rect x="3" y="4" width="18" height="16" rx="2" /></>,
  backend: <><ellipse cx="12" cy="5.5" rx="7" ry="3.5" /><path d="M5 5.5v6c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-6" /><path d="M5 11.5v6c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-6" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 5h2M10 18h4" /></>,
  database: <><ellipse cx="12" cy="5.5" rx="7" ry="3.5" /><path d="M5 5.5v6c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-6" /><path d="M5 11.5v6c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-6" /></>,
  cloud: <path d="M6.5 18A4.5 4.5 0 1 1 8 9.2a5 5 0 0 1 9.4 1.5A4 4 0 1 1 17.5 18Z" />,
  security: <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6Z" />,
  testing: <><path d="m9 11 3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>,
  tooling: <><path d="M14.7 6.3a1 1 0 0 0 0-1.4l-.6-.6a1 1 0 0 0-1.4 0l-1 1a6 6 0 0 0-2.6-.1l-.7-1.1a1 1 0 0 0-1.3-.3l-.8.5a1 1 0 0 0-.4 1.3l.7 1.2a6 6 0 0 0-1.3 2.2l-1.3.1a1 1 0 0 0-.9 1v1a1 1 0 0 0 .9 1l1.3.1a6 6 0 0 0 1.3 2.2l-.7 1.2a1 1 0 0 0 .4 1.3l.8.5a1 1 0 0 0 1.3-.3l.7-1.1a6 6 0 0 0 2.6-.1l1 1a1 1 0 0 0 1.4 0l.6-.6a1 1 0 0 0 0-1.4l-1-1a6 6 0 0 0 .1-2.6Z" /><circle cx="12" cy="12" r="2.2" /></>,
  platform: <><rect x="3" y="6" width="6" height="5" rx="1" /><rect x="15" y="6" width="6" height="5" rx="1" /><rect x="9" y="14" width="6" height="5" rx="1" /><path d="M12 6V3M12 14v-3M9 8.5H6M18 8.5h-3" /></>,
  genericTag: <><path d="m20 13-7 7-9-9V4h7l9 9Z" /><circle cx="8.5" cy="8.5" r="1" /></>,
};

const materialIconPaths: Record<ResumeSemanticIconId, ReactNode> = {
  aboutProfile: <path d="M12 12c2.67 0 8 1.34 8 4v2H4v-2c0-2.66 5.33-4 8-4Zm0-2a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
  skills: <path d="m22 19-3.5 3.5-5.2-5.2-2 2-1.4-1.4 2-2-5.2-5.2L10 7.2 8 5.2 9.4 3.8l2 2L14.2 3 19 7.8l-2.8 2.8 5.2 5.2Z" />,
  skillTags: <path d="M20.59 13.41 12 22l-8.59-8.59A2 2 0 0 1 2.83 12L11 3.83a2 2 0 0 1 1.41-.59H21v8.76a2 2 0 0 1-.41 1.41ZM7.5 7A1.5 1.5 0 1 0 9 8.5 1.5 1.5 0 0 0 7.5 7Z" />,
  projects: <path d="m12 2 8 4v12l-8 4-8-4V6Zm0 2.2L6 7v8.8l6 3 6-3V7Z" />,
  projectTech: <path d="M8 17 3 12l5-5 1.4 1.4L5.83 12l3.57 3.6Zm8 0-1.4-1.4 3.57-3.6-3.57-3.6L16 7l5 5Zm-3.3 4L11 20l2.3-17L15 4Z" />,
  experience: <path d="M5 9h3v10H5Zm5-4h3v14h-3Zm5 7h3v7h-3ZM3 21v-2h18v2Z" />,
  education: <path d="M12 3 1 9l11 6 9-4.91V17h2V9Zm0 13L5 12.18V15l7 4 7-4v-2.82Z" />,
  certificates: <path d="M17 3H7a2 2 0 0 0-2 2v14l4-2 3 2 3-2 4 2V5a2 2 0 0 0-2-2Zm-1 9h-3v3h-2v-3H8v-2h3V7h2v3h3Z" />,
  mail: <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5Z" />,
  phone: <path d="M6.62 10.79a15.1 15.1 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.3 11.3 0 0 0 3.59.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.3 11.3 0 0 0 .57 3.59 1 1 0 0 1-.24 1Z" />,
  link: <path d="M3.9 12a5 5 0 0 1 5-5h3v2h-3a3 3 0 0 0 0 6h3v2h-3a5 5 0 0 1-5-5Zm7.1 1h2v-2h-2Zm4.1-6h-3v2h3a3 3 0 0 1 0 6h-3v2h3a5 5 0 0 0 0-10Z" />,
  frontend: <path d="M4 5h16a2 2 0 0 1 2 2v8h-2V7H4v10h7v2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm12 14 5-5-5-5v3h-4v4h4Z" />,
  backend: <path d="M12 3C7.03 3 3 4.79 3 7v10c0 2.21 4.03 4 9 4s9-1.79 9-4V7c0-2.21-4.03-4-9-4Zm0 2c4.42 0 7 .99 7 2s-2.58 2-7 2-7-.99-7-2 2.58-2 7-2Zm0 12c-4.42 0-7-.99-7-2v-2.55c1.76 1.01 4.46 1.55 7 1.55s5.24-.54 7-1.55V15c0 1.01-2.58 2-7 2Z" />,
  mobile: <path d="M17 1H7a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2Zm-5 21a1.25 1.25 0 1 1 0-2.5A1.25 1.25 0 0 1 12 22Zm5-4H7V4h10Z" />,
  database: <path d="M12 3C7.03 3 3 4.79 3 7v10c0 2.21 4.03 4 9 4s9-1.79 9-4V7c0-2.21-4.03-4-9-4Zm0 2c4.42 0 7 .99 7 2s-2.58 2-7 2-7-.99-7-2 2.58-2 7-2Zm0 12c-4.42 0-7-.99-7-2v-2.55c1.76 1.01 4.46 1.55 7 1.55s5.24-.54 7-1.55V15c0 1.01-2.58 2-7 2Z" />,
  cloud: <path d="M19.35 10.04A7 7 0 0 0 5.4 8.3 5 5 0 0 0 6 18h13a4 4 0 0 0 .35-7.96Z" />,
  security: <path d="m12 2 7 3v6c0 4.52-2.9 8.74-7 10-4.1-1.26-7-5.48-7-10V5Z" />,
  testing: <path d="m9 16.17-3.88-3.88L3.7 13.7 9 19l12-12-1.41-1.41Z" />,
  tooling: <path d="M19.14 12.94a7.9 7.9 0 0 0 .06-.94 7.9 7.9 0 0 0-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.3 7.3 0 0 0-1.63-.94L14.4 2.5a.5.5 0 0 0-.49-.4h-3.82a.5.5 0 0 0-.49.4l-.36 2.82a7.3 7.3 0 0 0-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.7 8.84a.5.5 0 0 0 .12.64l2.03 1.58a7.9 7.9 0 0 0-.06.94c0 .32.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.5.39 1.05.71 1.63.94l.36 2.82a.5.5 0 0 0 .49.4h3.82a.5.5 0 0 0 .49-.4l.36-2.82c.58-.23 1.13-.55 1.63-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64ZM12 15.5A3.5 3.5 0 1 1 15.5 12 3.5 3.5 0 0 1 12 15.5Z" />,
  platform: <path d="M4 4h7v7H4Zm9 0h7v7h-7ZM8.5 13H15v7H8.5Zm-3 0h2v2h-2Zm11 0h2v2h-2ZM11 9.5h2V13h-2Z" />,
  genericTag: <path d="M20 10V4h-6L4 14l6 6L20 10ZM7.5 7A1.5 1.5 0 1 1 6 8.5 1.5 1.5 0 0 1 7.5 7Z" />,
};

function InlineGlyph({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={`c-glyph ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="c-glyph__svg" fill="none" stroke="currentColor" strokeWidth="1.75">
        {children}
      </svg>
    </span>
  );
}

export default function ResumeIcon({
  iconId,
  provider,
  className,
}: {
  iconId: ResumeSemanticIconId;
  provider: ResumeIconProvider;
  className?: string;
}) {
  if (provider === "local") {
    return <CyberpunkGlyph name={localIconMap[iconId]} className={className} />;
  }

  return (
    <InlineGlyph className={className}>
      {provider === "material" ? materialIconPaths[iconId] : lucideIconPaths[iconId]}
    </InlineGlyph>
  );
}

export function resolveResumeTagIconId(label: string): ResumeSemanticIconId {
  const normalized = label.trim().toLowerCase();

  if (!normalized) {
    return "genericTag";
  }

  if (/(react|vue|angular|html|css|sass|tailwind|ui|frontend)/.test(normalized)) {
    return "frontend";
  }

  if (/(android|ios|swift|kotlin|flutter|react native|mobile)/.test(normalized)) {
    return "mobile";
  }

  if (/(postgres|mysql|sqlite|mongo|redis|database|sql)/.test(normalized)) {
    return "database";
  }

  if (/(aws|azure|gcp|cloud|serverless)/.test(normalized)) {
    return "cloud";
  }

  if (/(security|auth|oauth|jwt|owasp|pentest|penetration|xss|csrf)/.test(normalized)) {
    return "security";
  }

  if (/(test|testing|jest|cypress|playwright|qa|quality)/.test(normalized)) {
    return "testing";
  }

  if (/(docker|kubernetes|terraform|ci\/cd|github actions|linux|bash|tool|figma)/.test(normalized)) {
    return "tooling";
  }

  if (/(platform|microservice|network|api|system)/.test(normalized)) {
    return "platform";
  }

  if (/(node|typescript|javascript|python|java|go|php|ruby|backend)/.test(normalized)) {
    return "backend";
  }

  return "genericTag";
}
