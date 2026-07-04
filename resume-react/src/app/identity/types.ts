export type DisplayNameMode = "placeholder" | "resume-candidate" | "custom";
export type PlaceholderFamilyId = "localized" | "masked" | "technical";
export type IdentityCandidateSource = "resume-draft" | "resume-template" | "placeholder" | "custom";

export interface PlatformIdentityPreferences {
  mode: DisplayNameMode;
  placeholderFamilyId: PlaceholderFamilyId;
  selectedResumeNameCandidateId: string;
  customDisplayName: string;
  nickname: string;
}

export interface IdentityCandidate {
  id: string;
  label: string;
  value: string;
  source: IdentityCandidateSource;
  sourceLabel: string;
  preview: string;
  placeholderFamilyId?: PlaceholderFamilyId;
}

export interface PlaceholderFamilyDefinition {
  id: PlaceholderFamilyId;
  label: string;
  description: string;
  resolvedValue: string;
  previews: readonly string[];
}

export interface ResolvedPlatformIdentity {
  displayName: string;
  nickname: string;
  mode: DisplayNameMode;
  source: IdentityCandidateSource;
  sourceLabel: string;
  isPlaceholder: boolean;
  candidateId: string | null;
  placeholderFamilyId: PlaceholderFamilyId;
}
