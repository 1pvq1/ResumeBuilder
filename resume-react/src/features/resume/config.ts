import type { ResumeProfileId } from "../../content/types";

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
