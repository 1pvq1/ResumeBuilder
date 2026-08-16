import type { ISkillGroup } from "../../domain/resume.types";

export const resumeExpertiseLimit = 8;

export function normalizeResumeExpertise(items: unknown, limit = resumeExpertiseLimit): string[] {
  if (!Array.isArray(items)) {
    return [];
  }

  const seen = new Set<string>();
  const expertise: string[] = [];

  for (const item of items) {
    if (typeof item !== "string") {
      continue;
    }

    const normalized = item.trim().replace(/\s+/g, " ");
    const key = normalized.toLowerCase();

    if (!normalized || seen.has(key)) {
      continue;
    }

    seen.add(key);
    expertise.push(normalized);

    if (expertise.length >= limit) {
      break;
    }
  }

  return expertise;
}

export function deriveResumeExpertiseFromSkills(skills: ISkillGroup[], limit = resumeExpertiseLimit): string[] {
  return normalizeResumeExpertise(
    skills.flatMap((group) => group.items.flatMap((item) => item.list)),
    limit,
  );
}
