import type { ResumeProfileId } from "../../content/types";
import type { CyberpunkGlyphName } from "../../shared/ui/CyberpunkGlyph";

export const resumeTemplates: Array<{ id: ResumeProfileId; label: string }> = [
  { id: "general", label: "General" },
  { id: "security", label: "Security" },
  { id: "dev", label: "Developer" },
];

export const resumeSectionNav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
] as const;

export const resumeRendererGlyphs = {
  aboutProfile: "user",
  skills: "bolt",
  skillTags: "target",
  projects: "inventory",
  projectTech: "code",
  experience: "network",
  education: "map",
  certificates: "check",
} satisfies Record<string, CyberpunkGlyphName>;
