import type { IAbout } from "../../domain/resume.types";
import type { ResumeDocument, ResumeProfile, SiteProfile } from "../../content/types";
import { formatResumeDisplayName } from "../../features/resume/resumeIdentity";
import type {
  IdentityCandidate,
  PlaceholderFamilyDefinition,
  PlaceholderFamilyId,
  PlatformIdentityPreferences,
  ResolvedPlatformIdentity,
} from "./types";

export const placeholderFamilyDefinitions: readonly PlaceholderFamilyDefinition[] = [
  {
    id: "localized",
    label: "Localized",
    description: "Familiar starter names styled like localized John-Doe placeholders.",
    resolvedValue: "John Doe",
    previews: ["John Doe", "张三", "山田太郎"],
  },
  {
    id: "masked",
    label: "Masked",
    description: "Abstract block characters that clearly signal an unresolved public name.",
    resolvedValue: "□□□",
    previews: ["□□□", "■■■", "▢▢▢"],
  },
  {
    id: "technical",
    label: "Technical",
    description: "Neutral technical placeholders suited to a platform still being configured.",
    resolvedValue: "USER",
    previews: ["USER", "XXX", "PROFILE"],
  },
] as const;

export interface PlatformIdentityCandidateParams {
  resumeDocuments: readonly ResumeDocument[];
  resumeProfiles: readonly ResumeProfile[];
  customDisplayName?: string;
}

export interface ResolvePlatformIdentityParams extends PlatformIdentityCandidateParams {
  preferences: PlatformIdentityPreferences;
  siteProfile?: Pick<SiteProfile, "name">;
}

export function listPlatformIdentityCandidates({
  customDisplayName,
  resumeDocuments,
  resumeProfiles,
}: PlatformIdentityCandidateParams): IdentityCandidate[] {
  const candidates: IdentityCandidate[] = [];
  const seenValues = new Set<string>();

  placeholderFamilyDefinitions.forEach((family) => {
    family.previews.forEach((preview, index) => {
      pushCandidate(
        candidates,
        seenValues,
        {
          id: `placeholder:${family.id}:${index}`,
          label: preview,
          value: preview,
          source: "placeholder",
          sourceLabel: `Placeholder · ${family.label}`,
          preview,
          placeholderFamilyId: family.id,
        },
      );
    });
  });

  resumeDocuments.forEach((document) => {
    buildAboutCandidates(document.about).forEach((entry) => {
      pushCandidate(
        candidates,
        seenValues,
        {
          id: `resume-draft:${document.id}:${entry.variant}`,
          label: entry.value,
          value: entry.value,
          source: "resume-draft",
          sourceLabel: `Resume draft · ${document.title}`,
          preview: entry.note,
        },
      );
    });
  });

  resumeProfiles.forEach((profile) => {
    buildAboutCandidates(profile.about).forEach((entry) => {
      pushCandidate(
        candidates,
        seenValues,
        {
          id: `resume-template:${profile.id}:${entry.variant}`,
          label: entry.value,
          value: entry.value,
          source: "resume-template",
          sourceLabel: `Built-in profile · ${profile.label}`,
          preview: entry.note,
        },
      );
    });
  });

  const normalizedCustomDisplayName = normalizeDisplayName(customDisplayName);

  if (normalizedCustomDisplayName) {
    pushCandidate(
      candidates,
      seenValues,
      {
        id: "custom:manual",
        label: normalizedCustomDisplayName,
        value: normalizedCustomDisplayName,
        source: "custom",
        sourceLabel: "Custom display name",
        preview: "Manual entry",
      },
    );
  }

  return candidates;
}

export function resolvePlatformIdentity({
  preferences,
  resumeDocuments,
  resumeProfiles,
  siteProfile,
}: ResolvePlatformIdentityParams): ResolvedPlatformIdentity {
  const candidates = listPlatformIdentityCandidates({
    resumeDocuments,
    resumeProfiles,
    customDisplayName: preferences.customDisplayName,
  });
  const resumeCandidates = candidates.filter((candidate) =>
    candidate.source === "resume-draft" || candidate.source === "resume-template");
  const placeholderFamily = getPlaceholderFamilyDefinition(preferences.placeholderFamilyId);
  const nickname = normalizeDisplayName(preferences.nickname);

  if (preferences.mode === "custom") {
    const customDisplayName = normalizeDisplayName(preferences.customDisplayName);

    if (customDisplayName) {
      return {
        displayName: customDisplayName,
        nickname,
        mode: "custom",
        source: "custom",
        sourceLabel: "Custom display name",
        isPlaceholder: false,
        candidateId: "custom:manual",
        placeholderFamilyId: placeholderFamily.id,
      };
    }
  }

  if (preferences.mode === "resume-candidate") {
    const selectedResumeCandidate = resumeCandidates.find((candidate) =>
      candidate.id === preferences.selectedResumeNameCandidateId)
      ?? resumeCandidates[0];

    if (selectedResumeCandidate) {
      return {
        displayName: selectedResumeCandidate.value,
        nickname,
        mode: "resume-candidate",
        source: selectedResumeCandidate.source,
        sourceLabel: selectedResumeCandidate.sourceLabel,
        isPlaceholder: false,
        candidateId: selectedResumeCandidate.id,
        placeholderFamilyId: placeholderFamily.id,
      };
    }
  }

  const placeholderCandidate = candidates.find((candidate) =>
    candidate.source === "placeholder"
    && candidate.placeholderFamilyId === placeholderFamily.id
    && candidate.value === placeholderFamily.resolvedValue)
    ?? {
      id: `placeholder:${placeholderFamily.id}:resolved`,
      label: placeholderFamily.resolvedValue,
      value: placeholderFamily.resolvedValue,
      source: "placeholder" as const,
      sourceLabel: `Placeholder · ${placeholderFamily.label}`,
      preview: placeholderFamily.description,
      placeholderFamilyId: placeholderFamily.id,
    };

  return {
    displayName: placeholderCandidate.value || normalizeDisplayName(siteProfile?.name) || placeholderFamily.resolvedValue,
    nickname,
    mode: "placeholder",
    source: "placeholder",
    sourceLabel: placeholderCandidate.sourceLabel,
    isPlaceholder: true,
    candidateId: placeholderCandidate.id,
    placeholderFamilyId: placeholderFamily.id,
  };
}

export function getPlaceholderFamilyDefinition(familyId: PlaceholderFamilyId) {
  return placeholderFamilyDefinitions.find((family) => family.id === familyId)
    ?? placeholderFamilyDefinitions[0];
}

function buildAboutCandidates(about: IAbout) {
  const fullName = normalizeDisplayName(about.name);
  const formattedDisplayName = normalizeDisplayName(formatResumeDisplayName(about));
  const preferredName = normalizeDisplayName(about.englishPreferredName);
  const candidates = [
    fullName ? { value: fullName, variant: "full", note: "Native or full name" } : null,
    formattedDisplayName && formattedDisplayName !== fullName
      ? { value: formattedDisplayName, variant: "formatted", note: "Formatted English display name" }
      : null,
    preferredName && preferredName !== fullName && preferredName !== formattedDisplayName
      ? { value: preferredName, variant: "preferred", note: "Preferred or nickname variant" }
      : null,
  ];

  return candidates.filter(Boolean) as Array<{ value: string; variant: string; note: string }>;
}

function pushCandidate(candidates: IdentityCandidate[], seenValues: Set<string>, candidate: IdentityCandidate) {
  const normalizedValue = normalizeCandidateValue(candidate.value);

  if (!normalizedValue || seenValues.has(normalizedValue)) {
    return;
  }

  seenValues.add(normalizedValue);
  candidates.push(candidate);
}

function normalizeCandidateValue(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function normalizeDisplayName(value?: string | null) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().replace(/\s+/g, " ");
}
