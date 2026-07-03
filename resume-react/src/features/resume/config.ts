import type { ResumeTemplateViewMode } from "../../content/types";
import type { CyberpunkGlyphName } from "../../shared/ui/CyberpunkGlyph";

export const resumeTemplateViewModes: Array<{ id: ResumeTemplateViewMode; label: string }> = [
  { id: "grid", label: "Grid" },
  { id: "list", label: "List" },
];

export const resumeSectionNav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
] as const;

export const resumeAppearanceOverrideSections = resumeSectionNav.map((section) => ({
  ...section,
  supportsTags: section.id === "about" || section.id === "skills" || section.id === "projects",
})) as Array<{ id: typeof resumeSectionNav[number]["id"]; label: string; supportsTags: boolean }>;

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
