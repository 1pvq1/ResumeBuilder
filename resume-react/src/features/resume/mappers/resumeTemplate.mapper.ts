import { listResumeProfiles } from "../../../content/resumes";
import type { ResumeProfile, ResumeTemplateId } from "../../../content/types";

export interface ResumeTemplateCardModel {
  id: ResumeTemplateId;
  label: string;
  shortLabel: string;
  professionalFocus: string;
  categoryId: ResumeProfile["categoryId"];
  categoryLabel: string;
  tags: string[];
  aliases: string[];
  featured: boolean;
  recommendedTheme: ResumeProfile["recommendedTheme"];
}

export function listResumeTemplateCards(): ResumeTemplateCardModel[] {
  return listResumeProfiles().map(toResumeTemplateCardModel);
}

export function toResumeTemplateCardModel(profile: ResumeProfile): ResumeTemplateCardModel {
  return {
    id: profile.id,
    label: profile.label,
    shortLabel: profile.shortLabel,
    professionalFocus: profile.professionalFocus,
    categoryId: profile.categoryId,
    categoryLabel: profile.categoryLabel,
    tags: [...profile.tags],
    aliases: [...profile.aliases],
    featured: profile.featured,
    recommendedTheme: profile.recommendedTheme,
  };
}
