import type { ResumeTemplateId } from "../../../../content/types";
import type { ResumeTemplateCardModel } from "../../mappers/resumeTemplate.mapper";
import type { ResumeSemanticIconId } from "../viewer/ResumeIcon";

export type ResumeTemplateCardVisualTheme = "minimal" | "material" | "fluent" | "cyberpunk";

export interface ResumeTemplateCardVisual {
  iconId: ResumeSemanticIconId;
  theme: ResumeTemplateCardVisualTheme;
}

const iconByTemplateId: Record<ResumeTemplateId, ResumeSemanticIconId> = {
  general: "platform",
  security: "security",
  dev: "frontend",
  android: "mobile",
  ios: "mobile",
  applications: "projects",
  systems: "platform",
  pentest: "security",
};

export function getResumeTemplateCardVisual(
  template: Pick<ResumeTemplateCardModel, "id" | "recommendedTheme">,
): ResumeTemplateCardVisual {
  return {
    iconId: iconByTemplateId[template.id],
    theme: template.recommendedTheme,
  };
}
