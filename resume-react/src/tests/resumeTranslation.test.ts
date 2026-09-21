import { test } from "node:test";
import { strict as assert } from "node:assert";
import type { ResumeTextTranslator, ResumeTranslationRequest } from "../domain/resume/translation";
import { ResumeTranslationService } from "../features/resume/application/ResumeTranslationService";
import { collectResumeTranslationSegments, applyResumeTranslationSegments } from "../features/resume/domain/translationSegments";
import { ResumeDocumentsRepository } from "../features/resume/infrastructure/ResumeDocumentStore";
import { createBlankResumeDocument } from "../features/resume/infrastructure/resumeDocuments/factories";
import { deleteResumeDocumentRecord } from "../features/resume/infrastructure/resumeDocuments/repository";
import { readStoredResumeDocuments, V6_RESUME_DOCUMENTS_STORAGE_KEY } from "../features/resume/infrastructure/resumeDocuments/storage";
import type { ResumeDocumentsStorage } from "../features/resume/infrastructure/resumeDocuments/types";

function memoryStorage(seed: Record<string, string> = {}): ResumeDocumentsStorage {
  const values = new Map(Object.entries(seed));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

function createService(storage = memoryStorage(), translator: ResumeTextTranslator = {
  async translate({ segments }: ResumeTranslationRequest) {
    return { segments: Object.fromEntries(Object.entries(segments).map(([key, value]) => [key, `译 ${value}`])) };
  },
}) {
  const repository = new ResumeDocumentsRepository(storage);
  let id = 0;
  const service = new ResumeTranslationService(
    repository, translator, () => "2026-09-20T00:00:00.000Z", () => `translated-${++id}`,
    () => {
      const template = createBlankResumeDocument("Engineer Resume");
      template.sourceTemplateId = "general";
      template.about.description = "Builds dependable systems.";
      template.about.email = "person@example.com";
      template.projects = [{ title: "Project Atlas", time: "2026", tech: "React", repoUrl: "https://example.com", summary: "Created an app.", contribution: ["Led design."] }];
      return template;
    },
  );
  return { repository, service };
}

test("translation extracts only text fields and rejects incomplete responses", () => {
  const source = createBlankResumeDocument();
  source.about.name = "Lin An";
  source.about.description = "Builds apps.";
  source.about.email = "lin@example.com";
  source.projects = [{ title: "Atlas", time: "2026", tech: "React", repoUrl: "https://example.com", summary: "An app.", contribution: ["Designed UI."] }];
  const segments = collectResumeTranslationSegments(source);
  assert.equal(segments["about.description"], "Builds apps.");
  assert.equal(segments["projects.0.summary"], "An app.");
  assert.equal(Object.values(segments).includes("lin@example.com"), false);
  assert.equal(Object.values(segments).includes("https://example.com"), false);
  assert.throws(() => applyResumeTranslationSegments(source, {}));
  const translated = applyResumeTranslationSegments(source, Object.fromEntries(Object.entries(segments).map(([key, value]) => [key, `译 ${value}`])));
  assert.equal(translated.about.description, "译 Builds apps.");
  assert.equal(translated.about.name, "Lin An");
  assert.equal(translated.projects[0].repoUrl, "https://example.com");
  assert.equal(translated.projects[0].title, "Atlas");
});

test("template translation creates one linked pair in one commit", async () => {
  const { repository, service } = createService();
  const result = await service.translateTemplate("general");
  const documents = repository.list();
  assert.equal(documents.length, 2);
  assert.equal(result.document.locale, "zh");
  assert.equal(result.document.translationGroupId, documents[1].translationGroupId);
  assert.equal(result.document.about.description, "译 Builds dependable systems.");
  assert.equal(result.document.about.email, "person@example.com");
});

test("deleting one language leaves its linked sibling usable", async () => {
  const storage = memoryStorage();
  const { repository, service } = createService(storage);
  const target = await service.translateTemplate("general");
  const source = repository.list().find((document) => document.locale === "en")!;
  assert.equal(deleteResumeDocumentRecord(target.document.id, storage), true);
  assert.equal(repository.get(source.id)?.locale, "en");
  assert.equal(repository.list().length, 1);
});

test("retranslation preserves manually edited sections and refreshes untouched sections", async () => {
  const { repository, service } = createService();
  const first = await service.translateTemplate("general");
  const source = repository.list().find((document) => document.locale === "en")!;
  repository.commit((documents) => ({
    documents: documents.map((document) => document.id === first.document.id
      ? { ...document, about: { ...document.about, description: "Manual Chinese copy" } }
      : document.id === source.id
        ? { ...document, about: { ...document.about, description: "New about." }, projects: document.projects.map((project) => ({ ...project, summary: "New project." })) }
        : document),
    result: undefined,
  }));
  const refreshed = await service.translateDocument(source.id, "zh");
  assert.deepEqual(refreshed.preservedSections, ["about"]);
  assert.equal(refreshed.document.about.description, "Manual Chinese copy");
  assert.equal(refreshed.document.projects[0].summary, "译 New project.");
  assert.equal(repository.list().length, 2);
});

test("provider failure and stale source leave translated drafts unchanged", async () => {
  const broken = createService(memoryStorage(), { async translate() { throw new Error("offline"); } });
  await assert.rejects(broken.service.translateTemplate("general"), /offline/);
  assert.equal(broken.repository.list().length, 0);

  const storage = memoryStorage();
  let release!: (value: { segments: Record<string, string> }) => void;
  const deferred = createService(storage, {
    translate: () => new Promise((resolve) => { release = resolve; }),
  });
  const source = createBlankResumeDocument();
  source.about.description = "Original";
  deferred.repository.commit((documents) => ({ documents: [source, ...documents], result: undefined }));
  const pending = deferred.service.translateDocument(source.id, "zh");
  deferred.repository.commit((documents) => ({ documents: documents.map((document) => document.id === source.id
    ? { ...document, about: { ...document.about, description: "Changed" } } : document), result: undefined }));
  release({ segments: { "overview.title": "简历", "about.description": "译 Original" } });
  await assert.rejects(pending, /changed during translation/);
  assert.equal(deferred.repository.list().length, 1);
});

test("target edits made during translation are preserved at commit time", async () => {
  const storage = memoryStorage();
  let release!: (value: { segments: Record<string, string> }) => void;
  let deferred = false;
  const translator: ResumeTextTranslator = {
    async translate({ segments }) {
      if (!deferred) return { segments: Object.fromEntries(Object.entries(segments).map(([key, value]) => [key, `译 ${value}`])) };
      return await new Promise((resolve) => { release = resolve; });
    },
  };
  const { repository, service } = createService(storage, translator);
  const first = await service.translateTemplate("general");
  const source = repository.list().find((document) => document.locale === "en")!;
  deferred = true;
  const pending = service.translateDocument(source.id, "zh");
  repository.commit((documents) => ({
    documents: documents.map((document) => document.id === first.document.id
      ? { ...document, about: { ...document.about, description: "Edited while translating" } }
      : document),
    result: undefined,
  }));
  const segments = collectResumeTranslationSegments(source);
  release({ segments: Object.fromEntries(Object.entries(segments).map(([key, value]) => [key, `新 ${value}`])) });
  const result = await pending;
  assert.deepEqual(result.preservedSections, ["about"]);
  assert.equal(result.document.about.description, "Edited while translating");
  assert.equal(repository.get(first.document.id)?.about.description, "Edited while translating");
});

test("v6 storage migrates language metadata and writes a new group", () => {
  const legacy = createBlankResumeDocument();
  const { locale: _locale, translationGroupId: _group, translationBaseline: _baseline, ...oldDocument } = legacy;
  void _locale; void _group; void _baseline;
  const storage = memoryStorage({ [V6_RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({ version: 6, documents: [oldDocument] }) });
  const [migrated] = readStoredResumeDocuments(storage);
  assert.equal(migrated.locale, "en");
  assert.equal(migrated.translationGroupId, legacy.id);
  assert.deepEqual(migrated.translationBaseline, {});
});
