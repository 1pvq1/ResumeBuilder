import { strict as assert } from "node:assert";
import { test } from "node:test";
import { listResumeTemplateCards } from "../features/resume/mappers/resumeTemplate.mapper";
import { getResumeTemplateCardVisual } from "../features/resume/components/workspace/resumeTemplateCardVisual";

test("resume template cards resolve role-specific icons while retaining their recommended themes", () => {
  const visuals = Object.fromEntries(
    listResumeTemplateCards().map((template) => [template.id, getResumeTemplateCardVisual(template)]),
  );

  assert.deepEqual(visuals, {
    general: { iconId: "platform", theme: "minimal" },
    security: { iconId: "security", theme: "cyberpunk" },
    dev: { iconId: "frontend", theme: "material" },
    android: { iconId: "mobile", theme: "material" },
    ios: { iconId: "mobile", theme: "fluent" },
    applications: { iconId: "projects", theme: "minimal" },
    systems: { iconId: "platform", theme: "fluent" },
    pentest: { iconId: "security", theme: "cyberpunk" },
  });
});
