import type { ResumeDocument } from "../../src/domain/resume/model.ts";
import type { ResumePdfExportRequest } from "../../src/domain/resume/pdf.ts";

const sections = ["about", "skills", "projects", "experience", "education", "certificates"];
const baselineSections = ["overview", ...sections, "footer"];
const designStrings = [
  "themeId", "contentWidth", "sectionSpacing", "cardPadding", "cardRadius",
  "iconProvider", "tagShape", "tagDensity", "tagDisplayMode", "tagIconProvider",
  "avatarSize", "avatarShape",
];

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function strings(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return keys.every((key) => typeof value[key] === "string");
}

function stringArray(value: unknown): boolean {
  return Array.isArray(value) && value.every((entry) => typeof entry === "string");
}

function optionalStrings(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return keys.every((key) => value[key] === undefined || typeof value[key] === "string");
}

function validContent(document: Record<string, unknown>): boolean {
  const about = document.about;
  const footer = document.footer;
  if (!record(about) || !record(footer)
    || !strings(about, ["name", "englishGivenName", "englishMiddleName", "englishFamilyName", "englishPreferredName", "englishNameStyle", "title", "description", "email", "github", "phone", "avatar"])
    || (about.expertise !== undefined && !stringArray(about.expertise))
    || !strings(footer, ["description"])) return false;

  const skills = document.skills;
  const certificates = document.certificates;
  const projects = document.projects;
  const experience = document.experience;
  const education = document.education;
  return Array.isArray(skills) && skills.every((group) => record(group) && strings(group, ["group"])
    && Array.isArray(group.items) && group.items.every((item: unknown) => record(item)
      && strings(item, ["title"]) && stringArray(item.list)
      && (item.description === undefined || stringArray(item.description))))
    && Array.isArray(certificates) && certificates.every((item) => record(item) && strings(item, ["name"])
      && optionalStrings(item, ["org", "time", "img", "id"]))
    && Array.isArray(projects) && projects.every((item) => record(item)
      && strings(item, ["title", "time", "tech", "summary"])
      && optionalStrings(item, ["repoUrl"]) && stringArray(item.contribution))
    && Array.isArray(experience) && experience.every((item) => record(item)
      && strings(item, ["company", "role", "time", "summary"]) && stringArray(item.details))
    && Array.isArray(education) && education.every((item) => record(item)
      && strings(item, ["school", "major", "degree", "time"]) && stringArray(item.details));
}

function validDesign(value: unknown): boolean {
  if (!record(value) || !strings(value, designStrings)
    || !record(value.certificateMedia)
    || !strings(value.certificateMedia, ["size", "spacing", "fit", "aspect"])
    || !record(value.sectionAppearanceOverrides)
    || !record(value.sectionContentLayouts)) return false;
  return Object.entries(value.sectionAppearanceOverrides).every(([key, override]) =>
    sections.includes(key) && record(override)
    && optionalStrings(override, ["iconProvider", "tagDisplayMode", "tagIconProvider"]))
    && Object.entries(value.sectionContentLayouts).every(([key, layout]) =>
      sections.includes(key) && key !== "about" && typeof layout === "string");
}

function validDocument(value: unknown): value is ResumeDocument {
  if (!record(value) || !strings(value, ["id", "title", "createdAt", "updatedAt", "targetRole", "translationGroupId"])
    || typeof value.id !== "string" || !value.id || value.id.length > 200
    || typeof value.title !== "string" || value.title.length > 500
    || (value.locale !== "en" && value.locale !== "zh") || value.status !== "draft"
    || (value.sourceTemplateId !== null && typeof value.sourceTemplateId !== "string")
    || !record(value.translationBaseline)
    || !Object.entries(value.translationBaseline).every(([key, text]) => baselineSections.includes(key) && typeof text === "string")
    || !record(value.sectionVisibility)
    || !sections.every((section) => record(value.sectionVisibility) && typeof value.sectionVisibility[section] === "boolean")
    || !validDesign(value.design)) return false;
  return validContent(value);
}

export function validateResumePdfRequest(value: unknown): ResumePdfExportRequest {
  if (!record(value) || value.schemaVersion !== 7 || !validDocument(value.document) || !record(value.preferences)) {
    throw new Error("Invalid PDF export request.");
  }
  const preferences = value.preferences;
  if (typeof preferences.themeId !== "string"
    || (preferences.mode !== "light" && preferences.mode !== "dark")
    || typeof preferences.darkness !== "number"
    || !Number.isFinite(preferences.darkness)
    || preferences.darkness < 0
    || preferences.darkness > 100
    || !record(preferences.cyberpunk)) {
    throw new Error("Invalid PDF appearance preferences.");
  }
  return value as unknown as ResumePdfExportRequest;
}
