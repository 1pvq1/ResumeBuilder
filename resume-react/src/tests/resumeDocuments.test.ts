import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY,
  LEGACY_RESUME_DOCUMENTS_STORAGE_KEY,
  OLDEST_RESUME_DOCUMENTS_STORAGE_KEY,
  PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY,
  RESUME_DOCUMENTS_STORAGE_KEY,
  VERY_OLDEST_RESUME_DOCUMENTS_STORAGE_KEY,
  createBlankResumeDocument,
  createResumeDocumentRecord,
  deleteResumeDocumentRecord,
  duplicateResumeDocumentRecord,
  getResumeDocumentRecord,
  listResumeDocumentRecords,
  updateResumeDocumentRecord,
  type ResumeDocumentsStorage,
} from "../features/resume/infrastructure/resumeDocumentsRepository";
import { resolveResumeSectionContentLayout } from "../features/resume/resumeDesign";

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
  assert.equal(blankDocument.design.themeId, "app");
  assert.equal(blankDocument.design.contentWidth, "standard");
  assert.equal(blankDocument.design.avatarShape, "ring");
  assert.equal(blankDocument.design.iconProvider, "local");
  assert.equal(blankDocument.design.tagDisplayMode, "text");
  assert.deepEqual(blankDocument.design.certificateMedia, {
    size: "standard",
    spacing: "normal",
    fit: "contain",
    aspect: "natural",
  });
  assert.deepEqual(blankDocument.design.sectionAppearanceOverrides.about, {
    tagDisplayMode: "icon",
    tagIconProvider: "brand",
  });
  assert.equal(blankDocument.about.englishNameStyle, "international");
  assert.deepEqual(blankDocument.about.expertise, []);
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

  assert.equal(payload.version, 7);
  assert.equal(created.design.cardPadding, "normal");
  assert.equal(created.design.tagIconProvider, "local");
  assert.equal(created.design.sectionAppearanceOverrides.about?.tagIconProvider, "brand");
  assert.equal(payload.documents?.[0]?.id, created.id);
});

test("creating from each built-in template clones built-in profile content", () => {
  const storage = createMemoryStorage();

  for (const templateId of ["general", "security", "dev", "android", "ios", "applications", "systems", "pentest"] as const) {
    const created = createResumeDocumentRecord({ templateId }, storage);

    assert.equal(created.sourceTemplateId, templateId);
    assert.ok(created.title.length > 0);
    assert.ok(created.skills.length > 0);
    assert.ok(created.about.expertise?.length);
    assert.notEqual(created.design.themeId, "app");
    assert.equal(created.design.tagDensity, "normal");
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
      projects: [
        {
          title: "Resume Builder",
          time: "2026",
          tech: "React, TypeScript",
          repoUrl: "https://github.com/example/resume-builder",
          summary: "Local-first resume authoring app.",
          contribution: ["Added split view preview."],
        },
      ],
    },
    storage,
  );

  assert.equal(updated?.title, "Platform Engineer Resume");
  assert.equal(getResumeDocumentRecord(created.id, storage)?.about.name, "Lin An");
  assert.equal(getResumeDocumentRecord(created.id, storage)?.projects[0]?.repoUrl, "https://github.com/example/resume-builder");

  const duplicate = duplicateResumeDocumentRecord(created.id, storage);
  assert.ok(duplicate);
  assert.notEqual(duplicate?.id, created.id);
  assert.equal(duplicate?.translationGroupId, duplicate?.id);
  assert.deepEqual(duplicate?.translationBaseline, {});
  assert.match(duplicate?.title ?? "", /Copy$/);
  assert.equal(listResumeDocumentRecords(storage).length, 2);

  assert.equal(deleteResumeDocumentRecord(created.id, storage), true);
  assert.equal(getResumeDocumentRecord(created.id, storage), null);
  assert.equal(listResumeDocumentRecords(storage).length, 1);
});

test("certificate image paths persist through document updates", () => {
  const storage = createMemoryStorage();
  const created = createResumeDocumentRecord(undefined, storage);

  const updated = updateResumeDocumentRecord(
    created.id,
    {
      certificates: [
        {
          name: "Secure Coding Certificate",
          org: "OpenAI Academy",
          time: "2026",
          img: "/assets/certificates/secure-coding.png",
          id: "CERT-42",
        },
      ],
    },
    storage,
  );

  assert.equal(updated?.certificates[0]?.img, "/assets/certificates/secure-coding.png");
  assert.equal(getResumeDocumentRecord(created.id, storage)?.certificates[0]?.img, "/assets/certificates/secure-coding.png");
});

test("legacy v1 resume documents gain default design and About expertise settings during normalization", () => {
  const storage = createMemoryStorage({
    [VERY_OLDEST_RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 1,
      documents: [
        {
          id: "legacy-doc",
          title: "Legacy Resume",
          sourceTemplateId: null,
          createdAt: "2026-06-20T00:00:00.000Z",
          updatedAt: "2026-06-20T00:00:00.000Z",
          status: "draft",
          targetRole: "Engineer",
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
            englishGivenName: "",
            englishMiddleName: "",
            englishFamilyName: "",
            englishPreferredName: "",
            englishNameStyle: "international",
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
      ],
    }),
  });

  const legacyDocument = getResumeDocumentRecord("legacy-doc", storage);

  assert.equal(legacyDocument?.design.contentWidth, "standard");
  assert.equal(legacyDocument?.design.cardRadius, "medium");
  assert.equal(legacyDocument?.design.themeId, "app");
  assert.equal(legacyDocument?.design.iconProvider, "local");
  assert.deepEqual(legacyDocument?.design.sectionAppearanceOverrides.about, {
    tagDisplayMode: "icon",
    tagIconProvider: "brand",
  });
  assert.deepEqual(legacyDocument?.about.expertise, []);
});

test("legacy v3 resume documents gain icon and tag defaults during normalization", () => {
  const storage = createMemoryStorage({
    [EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 3,
      documents: [
        {
          ...createBlankResumeDocument(),
          id: "v2-doc",
          title: "V2 Resume",
          design: {
            themeId: "minimal",
            contentWidth: "wide",
            sectionSpacing: "relaxed",
            cardPadding: "roomy",
            cardRadius: "soft",
            tagShape: "rounded",
            tagDensity: "compact",
            avatarSize: "lg",
            avatarShape: "hex",
          },
        },
      ],
    }),
  });

  const migratedDocument = getResumeDocumentRecord("v2-doc", storage);

  assert.equal(migratedDocument?.design.themeId, "minimal");
  assert.equal(migratedDocument?.design.iconProvider, "local");
  assert.equal(migratedDocument?.design.tagDisplayMode, "text");
  assert.equal(migratedDocument?.design.tagIconProvider, "local");
  assert.equal(migratedDocument?.design.sectionAppearanceOverrides.about?.tagIconProvider, "brand");
});

test("v4 resume documents gain empty composition overrides while retaining compatibility defaults", () => {
  const source = createBlankResumeDocument();
  const storage = createMemoryStorage({
    [LEGACY_RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 4,
      documents: [{
        ...source,
        id: "v4-layout-doc",
        design: {
          ...source.design,
          sectionContentLayouts: undefined,
        },
      }],
    }),
  });

  const migratedDocument = getResumeDocumentRecord("v4-layout-doc", storage);

  assert.deepEqual(migratedDocument?.design.sectionContentLayouts, {});
  assert.equal(migratedDocument && resolveResumeSectionContentLayout(migratedDocument.design, "skills"), "horizontal");
  assert.equal(migratedDocument && resolveResumeSectionContentLayout(migratedDocument.design, "experience"), "timeline");
});

test("v5 resume documents gain normalized certificate media settings", () => {
  const source = createBlankResumeDocument();
  const storage = createMemoryStorage({
    [PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 5,
      documents: [{
        ...source,
        id: "v5-certificate-media-doc",
        design: {
          ...source.design,
          certificateMedia: undefined,
        },
      }],
    }),
  });

  const migratedDocument = getResumeDocumentRecord("v5-certificate-media-doc", storage);

  assert.deepEqual(migratedDocument?.design.certificateMedia, {
    size: "standard",
    spacing: "normal",
    fit: "contain",
    aspect: "natural",
  });
});

test("v2 expertise is seeded from Skills while curated values normalize in stable order", () => {
  const source = createBlankResumeDocument();
  const storage = createMemoryStorage({
    [OLDEST_RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 2,
      documents: [{
        ...source,
        id: "expertise-doc",
        about: {
          ...source.about,
          expertise: [" React ", "react", "TypeScript", "", "Docker", "Kotlin", "Python", "Linux", "Figma", "FastAPI", "Overflow"],
        },
      }],
    }),
  });

  assert.deepEqual(getResumeDocumentRecord("expertise-doc", storage)?.about.expertise, [
    "React", "TypeScript", "Docker", "Kotlin", "Python", "Linux", "Figma", "FastAPI",
  ]);
});

test("malformed stored documents are ignored without breaking the workspace", () => {
  const storage = createMemoryStorage({
    [RESUME_DOCUMENTS_STORAGE_KEY]: JSON.stringify({
      version: 6,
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
            sectionAppearanceOverrides: {},
            sectionContentLayouts: {},
          },
          about: {
            name: "Lin An",
            englishGivenName: "",
            englishMiddleName: "",
            englishFamilyName: "",
            englishPreferredName: "",
            englishNameStyle: "international",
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
