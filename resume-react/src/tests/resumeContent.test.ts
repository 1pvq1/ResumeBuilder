import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  builtInResumeTemplateIds,
  featuredResumeProfileIds,
  getResumeProfile,
  listFeaturedResumeProfiles,
  listResumeCategories,
  normalizeResumeProfileId,
  resumeOrder,
} from "../content/resumes";
import { resumeRendererGlyphs, resumeSectionNav } from "../features/resume/config";
import { deriveResumeExpertise, toRenderableProfile } from "../features/resume/mappers/resumeRender.mapper";
import { defaultResumeDesignSettings } from "../features/resume/resumeDesign";
import { formatResumeDisplayName } from "../features/resume/resumeIdentity";

test("resume aliases normalize to canonical profile ids", () => {
  assert.equal(normalizeResumeProfileId(undefined), "general");
  assert.equal(normalizeResumeProfileId("sec"), "security");
  assert.equal(normalizeResumeProfileId("security"), "security");
  assert.equal(normalizeResumeProfileId("dev"), "dev");
  assert.equal(normalizeResumeProfileId("apps"), "applications");
  assert.equal(normalizeResumeProfileId("swiftui"), "ios");
  assert.equal(normalizeResumeProfileId("red-team"), "pentest");
  assert.equal(normalizeResumeProfileId("invalid"), null);
});

test("resume templates and content cover the supported built-in catalog and featured subset", () => {
  assert.deepEqual(
    resumeOrder,
    ["general", "security", "dev", "android", "ios", "applications", "systems", "pentest"],
  );
  assert.deepEqual([...builtInResumeTemplateIds], resumeOrder);
  assert.deepEqual([...featuredResumeProfileIds], ["general", "security", "dev"]);
  assert.deepEqual(listFeaturedResumeProfiles().map((profile) => profile.id), ["general", "security", "dev"]);
  assert.deepEqual(listResumeCategories().map((category) => category.id), ["broad", "security", "applications", "mobile", "systems"]);
});

test("resume section navigation contains the expected local anchors", () => {
  assert.deepEqual(
    resumeSectionNav.map((section) => section.id),
    ["about", "skills", "projects", "experience", "education", "certificates"],
  );
});

test("resume content lookup returns profile-specific data", () => {
  assert.match(getResumeProfile("general")?.about.name ?? "", /Alex Morgan/);
  assert.match(getResumeProfile("security")?.about.title ?? "", /Security/i);
  assert.match(getResumeProfile("dev")?.about.title ?? "", /Engineer|Developer/i);
  assert.match(getResumeProfile("android")?.about.title ?? "", /Android/i);
  assert.match(getResumeProfile("ios")?.about.title ?? "", /iOS|Swift/i);
  assert.match(getResumeProfile("systems")?.about.title ?? "", /Systems/i);
  assert.match(getResumeProfile("pentest")?.about.title ?? "", /Penetration|Tester/i);
});

test("resume identity formatter supports regional English name styles with fallback behavior", () => {
  const profile = getResumeProfile("android");

  assert.ok(profile);
  assert.equal(formatResumeDisplayName(getResumeProfile("general")!.about), "Alex Morgan");
  assert.equal(formatResumeDisplayName(getResumeProfile("security")!.about), "Yusuf Amina");
  assert.equal(formatResumeDisplayName(profile.about), "Mateo Garcia");
  assert.equal(
    formatResumeDisplayName({
      ...profile.about,
      englishGivenName: "",
      englishFamilyName: "",
    }),
    profile.about.name,
  );
});

test("resume expertise derives a stable capped set of tags from skills data", () => {
  const profile = getResumeProfile("dev");

  assert.ok(profile);

  const expertise = deriveResumeExpertise(toRenderableProfile(profile));

  assert.ok(expertise.length > 0);
  assert.ok(expertise.length <= 8);
  assert.equal(new Set(expertise.map((item) => item.toLowerCase())).size, expertise.length);
});

test("resume renderer glyph map covers the section and inline markers used by the viewer", () => {
  assert.deepEqual(
    Object.keys(resumeRendererGlyphs).sort(),
    ["aboutProfile", "certificates", "education", "experience", "projectTech", "projects", "skills", "skillTags"].sort(),
  );
});

test("built-in resume render model carries template theme defaults plus shared resume design defaults", () => {
  const generalProfile = getResumeProfile("general");
  const securityProfile = getResumeProfile("security");

  assert.ok(generalProfile);
  assert.ok(securityProfile);
  assert.deepEqual(toRenderableProfile(generalProfile).design, { ...defaultResumeDesignSettings, themeId: "minimal" });
  assert.deepEqual(toRenderableProfile(securityProfile).design, { ...defaultResumeDesignSettings, themeId: "cyberpunk" });
});
