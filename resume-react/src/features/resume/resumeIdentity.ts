import type { IAbout, ResumeEnglishNameStyle } from "../../domain/resume.types";

export const resumeEnglishNameStyleOptions: Array<{ id: ResumeEnglishNameStyle; label: string }> = [
  { id: "international", label: "International English" },
  { id: "north-america", label: "North America English" },
  { id: "east-asia", label: "East Asia English" },
  { id: "hong-kong", label: "Hong Kong English" },
];

export function formatResumeDisplayName(about: IAbout) {
  const fallback = about.name.trim();
  const givenName = about.englishGivenName.trim();
  const middleName = about.englishMiddleName.trim();
  const familyName = about.englishFamilyName.trim();
  const preferredName = about.englishPreferredName.trim();

  if (!familyName || (!givenName && !preferredName)) {
    return fallback;
  }

  switch (about.englishNameStyle) {
    case "north-america":
      return joinNameParts([preferredName || givenName, middleName, familyName]) || fallback;
    case "east-asia":
      return joinNameParts([familyName, preferredName || givenName, middleName]) || fallback;
    case "hong-kong":
      return joinNameParts([preferredName || givenName, familyName]) || fallback;
    case "international":
    default:
      return joinNameParts([givenName || preferredName, familyName]) || fallback;
  }
}

export function describeResumeNameStyle(style: ResumeEnglishNameStyle) {
  return resumeEnglishNameStyleOptions.find((option) => option.id === style)?.label ?? "International English";
}

function joinNameParts(parts: string[]) {
  return parts.filter(Boolean).join(" ").trim();
}
