import { devProfile as legacyDevProfile } from "../../data/profiles/dev.profile";
import { generalProfile as legacyGeneralProfile } from "../../data/profiles/general.profile";
import { securityProfile as legacySecurityProfile } from "../../data/profiles/security.profile";
import type { ResumeProfile, ResumeProfileId } from "../types";

const resumeProfiles: Record<ResumeProfileId, ResumeProfile> = {
  general: {
    ...legacyGeneralProfile,
    id: "general",
    legacyId: legacyGeneralProfile.id,
    aliases: ["general"],
    label: "General Resume",
    shortLabel: "General",
    professionalFocus: "Broad software, systems, and operations profile",
    recommendedTheme: "minimal",
    printTitle: "General Resume",
  },
  security: {
    ...legacySecurityProfile,
    id: "security",
    legacyId: legacySecurityProfile.id,
    aliases: ["security", "sec"],
    label: "Security Resume",
    shortLabel: "Security",
    professionalFocus: "Security research, auditing, and penetration testing",
    recommendedTheme: "cyberpunk",
    printTitle: "Security Resume",
  },
  dev: {
    ...legacyDevProfile,
    id: "dev",
    legacyId: legacyDevProfile.id,
    aliases: ["dev"],
    label: "Developer Resume",
    shortLabel: "Developer",
    professionalFocus: "Cross-platform product engineering and AI applications",
    recommendedTheme: "material",
    printTitle: "Developer Resume",
  },
};

export const resumeOrder: ResumeProfileId[] = ["general", "security", "dev"];

export function listResumeProfiles(): ResumeProfile[] {
  return resumeOrder.map((profileId) => resumeProfiles[profileId]);
}

export function normalizeResumeProfileId(profileId?: string): ResumeProfileId | null {
  if (!profileId) {
    return "general";
  }

  const normalized = profileId.trim().toLowerCase();

  if (normalized === "general") {
    return "general";
  }

  if (normalized === "dev") {
    return "dev";
  }

  if (normalized === "security" || normalized === "sec") {
    return "security";
  }

  return null;
}

export function getResumeProfile(profileId?: string): ResumeProfile | null {
  const normalized = normalizeResumeProfileId(profileId);
  return normalized ? resumeProfiles[normalized] : null;
}
