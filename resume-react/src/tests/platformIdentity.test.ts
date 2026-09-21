import { test } from "node:test";
import { strict as assert } from "node:assert";
import { listResumeProfiles } from "../content/resumes";
import { resolvePlatformIdentity, listPlatformIdentityCandidates } from "../app/identity/platformIdentity";
import type { ResumeDocument } from "../content/types";
import type { PlatformIdentityPreferences } from "../app/identity/types";

const basePreferences: PlatformIdentityPreferences = {
  mode: "placeholder",
  placeholderFamilyId: "localized",
  selectedResumeNameCandidateId: "",
  customDisplayName: "",
  nickname: "",
};

const resumeDrafts: ResumeDocument[] = [
  {
    id: "draft-general",
    locale: "en",
    translationGroupId: "draft-general",
    translationBaseline: {},
    title: "Primary Draft",
    sourceTemplateId: "general",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    status: "draft",
    targetRole: "Platform Engineer",
    sectionVisibility: {
      about: true,
      skills: true,
      projects: true,
      experience: true,
      education: true,
      certificates: true,
    },
    design: {
      themeId: "app",
      contentWidth: "standard",
      sectionSpacing: "normal",
      cardPadding: "normal",
      cardRadius: "medium",
      iconProvider: "local",
      tagShape: "pill",
      tagDensity: "normal",
      tagDisplayMode: "text",
      tagIconProvider: "local",
      avatarSize: "md",
      avatarShape: "ring",
      certificateMedia: {
        size: "standard",
        spacing: "normal",
        fit: "contain",
        aspect: "natural",
      },
      sectionAppearanceOverrides: {},
      sectionContentLayouts: {},
    },
    about: {
      name: "张三",
      englishGivenName: "San",
      englishMiddleName: "",
      englishFamilyName: "Zhang",
      englishPreferredName: "Alex",
      englishNameStyle: "international",
      title: "Engineer",
      description: "Draft profile",
      email: "draft@example.com",
      github: "https://github.com/draft",
      phone: "000",
      avatar: "",
    },
    skills: [],
    certificates: [],
    projects: [],
    experience: [],
    education: [],
    footer: {
      description: "",
    },
  },
];

test("identity defaults resolve to placeholder mode instead of built-in resume names", () => {
  const resolved = resolvePlatformIdentity({
    preferences: basePreferences,
    resumeDocuments: [],
    resumeProfiles: listResumeProfiles(),
  });

  assert.equal(resolved.displayName, "John Doe");
  assert.equal(resolved.isPlaceholder, true);
  assert.equal(resolved.source, "placeholder");
});

test("resume draft candidates rank above built-in profile fallbacks and deduplicate cleanly", () => {
  const candidates = listPlatformIdentityCandidates({
    resumeDocuments: resumeDrafts,
    resumeProfiles: listResumeProfiles(),
  });
  const resumeCandidates = candidates.filter((candidate) =>
    candidate.source === "resume-draft" || candidate.source === "resume-template");

  assert.equal(resumeCandidates[0]?.source, "resume-draft");
  assert.ok(resumeCandidates.some((candidate) => candidate.value === "San Zhang"));
  assert.ok(resumeCandidates.some((candidate) => candidate.sourceLabel === "Resume draft · Primary Draft"));
});

test("custom mode resolves to the manual display name while keeping nickname metadata separate", () => {
  const resolved = resolvePlatformIdentity({
    preferences: {
      ...basePreferences,
      mode: "custom",
      customDisplayName: "Operator Zero",
      nickname: "Oz",
    },
    resumeDocuments: resumeDrafts,
    resumeProfiles: listResumeProfiles(),
  });

  assert.equal(resolved.displayName, "Operator Zero");
  assert.equal(resolved.nickname, "Oz");
  assert.equal(resolved.isPlaceholder, false);
});

test("resume-candidate mode resolves to the selected draft candidate when available", () => {
  const candidates = listPlatformIdentityCandidates({
    resumeDocuments: resumeDrafts,
    resumeProfiles: listResumeProfiles(),
  });
  const selectedCandidate = candidates.find((candidate) =>
    candidate.source === "resume-draft" && candidate.value === "San Zhang");

  assert.ok(selectedCandidate);

  const resolved = resolvePlatformIdentity({
    preferences: {
      ...basePreferences,
      mode: "resume-candidate",
      selectedResumeNameCandidateId: selectedCandidate?.id ?? "",
    },
    resumeDocuments: resumeDrafts,
    resumeProfiles: listResumeProfiles(),
  });

  assert.equal(resolved.displayName, "San Zhang");
  assert.equal(resolved.source, "resume-draft");
});
