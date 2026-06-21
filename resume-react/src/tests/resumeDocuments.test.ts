import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  RESUME_DOCUMENTS_STORAGE_KEY,
  createBlankResumeDocument,
  createResumeDocumentRecord,
  deleteResumeDocumentRecord,
  duplicateResumeDocumentRecord,
  getResumeDocumentRecord,
  listResumeDocumentRecords,
  updateResumeDocumentRecord,
  type ResumeDocumentsStorage,
} from "../features/resume/infrastructure/resumeDocumentsRepository";

function createMemoryStorage(seed: Record<string, string> = {}): ResumeDocumentsStorage & { snapshot: () => Record<string, string> } {
  const store = new Map(Object.entries(seed));

  return {
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    removeItem(key: string) {
      store.delete(key);
    },
    snapshot() {
      return Object.fromEntries(store.entries());
    },
  };
}

test("creating a blank resume yields a valid default document shape", () => {
  const blankDocument = createBlankResumeDocument();

  assert.equal(typeof blankDocument.id, "string");
  assert.equal(blankDocument.title, "Untitled Resume");
  assert.equal(blankDocument.sourceTemplateId, null);
  assert.equal(blankDocument.status, "draft");
  assert.equal(blankDocument.sectionVisibility.about, true);
  assert.equal(blankDocument.sectionVisibility.skills, true);
});

test("creating and listing resumes persists them in local storage", () => {
  const storage = createMemoryStorage();
  const created = createResumeDocumentRecord(undefined, storage);

  assert.equal(getResumeDocumentRecord(created.id, storage)?.id, created.id);
  assert.equal(listResumeDocumentRecords(storage).length, 1);

  const payload = JSON.parse(storage.snapshot()[RESUME_DOCUMENTS_STORAGE_KEY] ?? "{}") as {
    version?: number;
    documents?: Array<{ id?: string }>;
  };

  assert.equal(payload.version, 1);
  assert.equal(payload.documents?.[0]?.id, created.id);
});

test("creating from each built-in template clones built-in profile content", () => {
  const storage = createMemoryStorage();

  for (const templateId of ["general", "security", "dev"] as const) {
    const created = createResumeDocumentRecord({ templateId }, storage);

    assert.equal(created.sourceTemplateId, templateId);
    assert.ok(created.title.length > 0);
    assert.ok(created.skills.length > 0);
  }
});

test("updating, duplicating, and deleting a resume document round-trip correctly", () => {
  const storage = createMemoryStorage();
  const created = createResumeDocumentRecord(undefined, storage);
  const updated = updateResumeDocumentRecord(
    created.id,
    {
      title: "Platform Engineer Resume",
      targetRole: "Platform Engineer",
      about: {
        ...created.about,
        name: "Lin An",
      },
    },
    storage,
  );

  assert.equal(updated?.title, "Platform Engineer Resume");
  assert.equal(getResumeDocumentRecord(created.id, storage)?.about.name, "Lin An");

  const duplicate = duplicateResumeDocumentRecord(created.id, storage);
  assert.ok(duplicate);
  assert.notEqual(duplicate?.id, created.id);
  assert.match(duplicate?.title ?? "", /Copy$/);
  assert.equal(listResumeDocumentRecords(storage).length, 2);

  assert.equal(deleteResumeDocumentRecord(created.id, storage), true);
  assert.equal(getResumeDocumentRecord(created.id, storage), null);
  assert.equal(listResumeDocumentRecords(storage).length, 1);
});

test("malformed stored documents are ignored without breaking the workspace", () => {
  const storage = createMemoryStorage({
    [RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 1,
      documents: [
        {
          id: "valid-doc",
          title: "Saved Resume",
          sourceTemplateId: null,
          createdAt: "2026-06-20T00:00:00.000Z",
          updatedAt: "2026-06-20T00:00:00.000Z",
          status: "draft",
          targetRole: "",
          sectionVisibility: {
            about: true,
            skills: true,
            projects: true,
            experience: true,
            education: true,
            certificates: true,
          },
          about: {
            name: "Lin An",
            title: "Engineer",
            description: "",
            email: "",
            github: "",
            phone: "",
            avatar: "/avatar.png",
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
        {
          title: "Broken Resume",
        },
      ],
    }),
  });

  const documents = listResumeDocumentRecords(storage);

  assert.equal(documents.length, 1);
  assert.equal(documents[0]?.id, "valid-doc");
});
