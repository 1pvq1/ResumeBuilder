import { listResumeProfiles } from "../../../content/resumes";
import type { ResumeProfile, ResumeTemplateId } from "../../../content/types";
import { resumeTemplates } from "../config";

export interface ResumeTemplateCardModel {
  id: ResumeTemplateId;
  label: string;
  shortLabel: string;
  professionalFocus: string;
}

export function listResumeTemplateCards(): ResumeTemplateCardModel[] {
  const profiles = listResumeProfiles();

  return resumeTemplates.flatMap((template) => {
    const profile = profiles.find((entry) => entry.id === template.id);

    if (!profile) {
      return [];
    }

    return [toResumeTemplateCardModel(profile)];
  });
}

export function toResumeTemplateCardModel(profile: ResumeProfile): ResumeTemplateCardModel {
  return {
    id: profile.id,
    label: profile.label,
    shortLabel: profile.shortLabel,
    professionalFocus: profile.professionalFocus,
  };
}
