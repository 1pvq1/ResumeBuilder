import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  rankResumeCollectionItems,
  scoreResumeCollectionContent,
} from "../features/resume/mappers/resumeCollectionLayout";
import {
  defaultResumeDesignSettings,
  normalizeResumeDesignSettings,
  resolveResumeSectionContentLayout,
} from "../features/resume/resumeDesign";

test("content layout defaults preserve the existing resume compositions", () => {
  assert.equal(resolveResumeSectionContentLayout(defaultResumeDesignSettings, "skills"), "horizontal");
  assert.equal(resolveResumeSectionContentLayout(defaultResumeDesignSettings, "projects"), "vertical");
  assert.equal(resolveResumeSectionContentLayout(defaultResumeDesignSettings, "experience"), "timeline");
});

test("content layout normalization accepts eligible presets and ignores invalid section values", () => {
  const design = normalizeResumeDesignSettings({
    sectionContentLayouts: {
      skills: "adaptive",
      projects: "grid",
      experience: "timeline",
      education: "timeline",
      certificates: "invalid",
    },
  });

  assert.deepEqual(design.sectionContentLayouts, {
    skills: "adaptive",
    projects: "grid",
    experience: "timeline",
  });
});

test("certificate media settings normalize property-by-property", () => {
  const design = normalizeResumeDesignSettings({
    certificateMedia: {
      size: "large",
      spacing: "invalid",
      fit: "cover",
      aspect: "document",
    },
  });

  assert.deepEqual(design.certificateMedia, {
    size: "large",
    spacing: "normal",
    fit: "cover",
    aspect: "document",
  });
});

test("adaptive ranking selects the densest item and preserves source order for ties", () => {
  const items = [
    { label: "First", score: scoreResumeCollectionContent({ text: ["same"] }) },
    { label: "Lead", score: scoreResumeCollectionContent({ text: ["A detailed project summary", "React", "TypeScript"], listItemCount: 3 }) },
    { label: "Third", score: scoreResumeCollectionContent({ text: ["same"] }) },
  ];

  const ranked = rankResumeCollectionItems(items, (item) => item.score);

  assert.deepEqual(ranked.map((entry) => entry.item.label), ["Lead", "First", "Third"]);
  assert.deepEqual(ranked.map((item) => item.sourceIndex), [1, 0, 2]);
});
