import type { ResumeDocument, ResumeTranslationSection } from "../../../domain/resume/model";

export const translationSections: readonly ResumeTranslationSection[] = [
  "overview", "about", "skills", "projects", "experience", "education", "certificates", "footer",
];

export function collectResumeTranslationSegments(document: ResumeDocument): Record<string, string> {
  const segments: Record<string, string> = {};
  const add = (path: string, value: string | undefined) => {
    if (value?.trim()) segments[path] = value;
  };
  const addList = (path: string, values: string[] | undefined) => values?.forEach((value, index) => add(`${path}.${index}`, value));

  add("overview.title", document.title);
  add("overview.targetRole", document.targetRole);
  add("about.title", document.about.title);
  add("about.description", document.about.description);
  addList("about.expertise", document.about.expertise);
  document.skills.forEach((group, groupIndex) => {
    const path = `skills.${groupIndex}`;
    add(`${path}.group`, group.group);
    group.items.forEach((item, itemIndex) => {
      const itemPath = `${path}.items.${itemIndex}`;
      add(`${itemPath}.title`, item.title);
      addList(`${itemPath}.list`, item.list);
      addList(`${itemPath}.description`, item.description);
    });
  });
  document.projects.forEach((project, index) => {
    add(`projects.${index}.summary`, project.summary);
    addList(`projects.${index}.contribution`, project.contribution);
  });
  document.experience.forEach((item, index) => {
    add(`experience.${index}.role`, item.role);
    add(`experience.${index}.summary`, item.summary);
    addList(`experience.${index}.details`, item.details);
  });
  document.education.forEach((item, index) => {
    add(`education.${index}.major`, item.major);
    add(`education.${index}.degree`, item.degree);
    addList(`education.${index}.details`, item.details);
  });
  document.certificates.forEach((item, index) => add(`certificates.${index}.name`, item.name));
  add("footer.description", document.footer.description);
  return segments;
}

export function applyResumeTranslationSegments(source: ResumeDocument, translated: Record<string, string>): ResumeDocument {
  const expected = collectResumeTranslationSegments(source);
  const expectedKeys = Object.keys(expected).sort();
  const actualKeys = Object.keys(translated).sort();
  if (JSON.stringify(expectedKeys) !== JSON.stringify(actualKeys)
    || actualKeys.some((key) => typeof translated[key] !== "string" || !translated[key].trim())) {
    throw new Error("The translation response did not match the requested resume fields.");
  }

  const result: ResumeDocument = JSON.parse(JSON.stringify(source)) as ResumeDocument;
  for (const [key, value] of Object.entries(translated)) {
    const path = key.startsWith("overview.") ? key.split(".").slice(1) : key.split(".");
    let current: unknown = result;
    for (const part of path.slice(0, -1)) {
      if (!current || typeof current !== "object") throw new Error("Invalid translation field path.");
      current = (current as Record<string, unknown>)[part];
    }
    if (!current || typeof current !== "object") throw new Error("Invalid translation field path.");
    (current as Record<string, unknown>)[path[path.length - 1]] = value;
  }
  return result;
}

export function snapshotResumeSection(document: ResumeDocument, section: ResumeTranslationSection): string {
  if (section === "overview") return JSON.stringify([document.title, document.targetRole]);
  return JSON.stringify(document[section]);
}

export function copyResumeSection(target: ResumeDocument, source: ResumeDocument, section: ResumeTranslationSection): void {
  if (section === "overview") {
    target.title = source.title;
    target.targetRole = source.targetRole;
  } else {
    // Source was reconstructed from a validated, detached copy.
    (target as unknown as Record<string, unknown>)[section] = source[section];
  }
}
