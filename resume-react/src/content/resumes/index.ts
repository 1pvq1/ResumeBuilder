import { androidProfile as legacyAndroidProfile } from "./profiles/android.profile";
import { applicationsProfile as legacyApplicationsProfile } from "./profiles/applications.profile";
import { devProfile as legacyDevProfile } from "./profiles/dev.profile";
import { generalProfile as legacyGeneralProfile } from "./profiles/general.profile";
import { iosProfile as legacyIosProfile } from "./profiles/ios.profile";
import { pentestProfile as legacyPentestProfile } from "./profiles/pentest.profile";
import { securityProfile as legacySecurityProfile } from "./profiles/security.profile";
import { systemsProfile as legacySystemsProfile } from "./profiles/systems.profile";
import type { ResumeProfile, ResumeProfileId, ResumeTemplateCategory } from "../types";

export const builtInResumeTemplateIds = [
  "general",
  "security",
  "dev",
  "android",
  "ios",
  "applications",
  "systems",
  "pentest",
] as const satisfies readonly ResumeProfileId[];

export const featuredResumeProfileIds = [
  "general",
  "security",
  "dev",
] as const satisfies readonly ResumeProfileId[];

export const resumeOrder: ResumeProfileId[] = [...builtInResumeTemplateIds];

const resumeProfiles: Record<ResumeProfileId, ResumeProfile> = {
  general: {
    ...legacyGeneralProfile,
    id: "general",
    legacyId: legacyGeneralProfile.id,
    aliases: ["general", "broad", "all-round"],
    label: "General Resume",
    shortLabel: "General",
    professionalFocus: "Broad software, systems, and operations profile",
    categoryId: "broad",
    categoryLabel: "Broad Engineering",
    tags: ["Full-Stack", "Operations", "Automation", "Support"],
    featured: true,
    sortOrder: 10,
    recommendedTheme: "minimal",
    printTitle: "General Resume",
  },
  security: {
    ...legacySecurityProfile,
    id: "security",
    legacyId: legacySecurityProfile.id,
    aliases: ["security", "sec", "appsec"],
    label: "Security Resume",
    shortLabel: "Security",
    professionalFocus: "Security research, auditing, and penetration testing",
    categoryId: "security",
    categoryLabel: "Security",
    tags: ["AppSec", "Audit", "Reverse Engineering", "Threat Analysis"],
    featured: true,
    sortOrder: 20,
    recommendedTheme: "cyberpunk",
    printTitle: "Security Resume",
  },
  dev: {
    ...legacyDevProfile,
    id: "dev",
    legacyId: legacyDevProfile.id,
    aliases: ["dev", "developer", "cross-platform"],
    label: "Developer Resume",
    shortLabel: "Developer",
    professionalFocus: "Cross-platform product engineering and AI applications",
    categoryId: "applications",
    categoryLabel: "Applications",
    tags: ["Kotlin", "React", "AI Tools", "Cross-Platform"],
    featured: true,
    sortOrder: 30,
    recommendedTheme: "material",
    printTitle: "Developer Resume",
  },
  android: {
    ...legacyAndroidProfile,
    id: "android",
    legacyId: legacyAndroidProfile.id,
    aliases: ["android", "android-dev", "kotlin-android"],
    label: "Android Resume",
    shortLabel: "Android",
    professionalFocus: "Native Android feature delivery, offline-first mobile workflows, and performance tuning",
    categoryId: "mobile",
    categoryLabel: "Mobile",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Performance"],
    featured: false,
    sortOrder: 40,
    recommendedTheme: "material",
    printTitle: "Android Resume",
  },
  ios: {
    ...legacyIosProfile,
    id: "ios",
    legacyId: legacyIosProfile.id,
    aliases: ["ios", "swift", "swiftui"],
    label: "iOS Resume",
    shortLabel: "iOS",
    professionalFocus: "SwiftUI product delivery, release discipline, and polished client experiences",
    categoryId: "mobile",
    categoryLabel: "Mobile",
    tags: ["iOS", "SwiftUI", "Accessibility", "Release"],
    featured: false,
    sortOrder: 50,
    recommendedTheme: "fluent",
    printTitle: "iOS Resume",
  },
  applications: {
    ...legacyApplicationsProfile,
    id: "applications",
    legacyId: legacyApplicationsProfile.id,
    aliases: ["applications", "apps", "product-apps"],
    label: "Applications Resume",
    shortLabel: "Apps",
    professionalFocus: "Product-focused application engineering for workflow, dashboard, and internal software delivery",
    categoryId: "applications",
    categoryLabel: "Applications",
    tags: ["Product Apps", "React", "FastAPI", "Workflows"],
    featured: false,
    sortOrder: 60,
    recommendedTheme: "minimal",
    printTitle: "Applications Resume",
  },
  systems: {
    ...legacySystemsProfile,
    id: "systems",
    legacyId: legacySystemsProfile.id,
    aliases: ["systems", "system", "platform-ops"],
    label: "Systems Resume",
    shortLabel: "Systems",
    professionalFocus: "Systems reliability, automation, observability, and operational hardening",
    categoryId: "systems",
    categoryLabel: "Systems",
    tags: ["Linux", "Automation", "Observability", "Reliability"],
    featured: false,
    sortOrder: 70,
    recommendedTheme: "fluent",
    printTitle: "Systems Resume",
  },
  pentest: {
    ...legacyPentestProfile,
    id: "pentest",
    legacyId: legacyPentestProfile.id,
    aliases: ["pentest", "pen-test", "penetration-testing", "red-team"],
    label: "Pentest Resume",
    shortLabel: "Pentest",
    professionalFocus: "Penetration testing, attack-path validation, and remediation-focused security assessment",
    categoryId: "security",
    categoryLabel: "Security",
    tags: ["Pentest", "Web Security", "Mobile Security", "Reporting"],
    featured: false,
    sortOrder: 80,
    recommendedTheme: "cyberpunk",
    printTitle: "Pentest Resume",
  },
};

const profileIdByAlias = new Map<string, ResumeProfileId>(
  Object.values(resumeProfiles).flatMap((profile) => [
    [profile.id, profile.id] as const,
    ...profile.aliases.map((alias) => [alias.toLowerCase(), profile.id] as const),
  ]),
);

export function listResumeProfiles(): ResumeProfile[] {
  return resumeOrder.map((profileId) => resumeProfiles[profileId]);
}

export function listFeaturedResumeProfiles(): ResumeProfile[] {
  return [...featuredResumeProfileIds]
    .map((profileId) => resumeProfiles[profileId])
    .filter((profile) => profile.featured);
}

export function listResumeCategories(): ResumeTemplateCategory[] {
  const categories = new Map<ResumeProfile["categoryId"], ResumeTemplateCategory>();

  listResumeProfiles().forEach((profile) => {
    if (!categories.has(profile.categoryId)) {
      categories.set(profile.categoryId, {
        id: profile.categoryId,
        label: profile.categoryLabel,
      });
    }
  });

  return [...categories.values()];
}

export function normalizeResumeProfileId(profileId?: string): ResumeProfileId | null {
  if (!profileId) {
    return "general";
  }

  return profileIdByAlias.get(profileId.trim().toLowerCase()) ?? null;
}

export function getResumeProfile(profileId?: string): ResumeProfile | null {
  const normalized = normalizeResumeProfileId(profileId);
  return normalized ? resumeProfiles[normalized] : null;
}
