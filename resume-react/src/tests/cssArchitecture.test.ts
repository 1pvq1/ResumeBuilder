import { test } from "node:test";
import { strict as assert } from "node:assert";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const projectRoot = join(process.cwd(), "src");
const activeCodeRoots = [
  join(projectRoot, "app"),
  join(projectRoot, "content"),
  join(projectRoot, "features"),
  join(projectRoot, "shared", "ui"),
];
const activeCodeFiles = [join(projectRoot, "main.tsx")];
const styleRoots = [
  join(projectRoot, "shared", "styles"),
  join(projectRoot, "features"),
];
const forbiddenLegacyRoots = [
  join(projectRoot, "components"),
  join(projectRoot, "context"),
  join(projectRoot, "data"),
  join(projectRoot, "pages"),
  join(projectRoot, "presentation"),
  join(projectRoot, "styles"),
  join(projectRoot, "viewmodel"),
];
const allowedStyleSuffix = /\.(public|minimal|cyberpunk|fluent|material|foundation|component|pattern|page|utility)\.css$/;

function walkFiles(directory: string, predicate: (filePath: string) => boolean, bucket: string[] = []) {
  for (const entry of readdirSync(directory)) {
    const entryPath = join(directory, entry);
    const entryStats = statSync(entryPath);

    if (entryStats.isDirectory()) {
      walkFiles(entryPath, predicate, bucket);
      continue;
    }

    if (predicate(entryPath)) {
      bucket.push(entryPath);
    }
  }

  return bucket;
}

test("new css files use the layered dotted naming convention", () => {
  const cssFiles = styleRoots.flatMap((root) => walkFiles(root, (filePath) => filePath.endsWith(".css")));
  const invalidFiles = cssFiles.filter((filePath) => !allowedStyleSuffix.test(filePath));

  assert.deepEqual(
    invalidFiles.map((filePath) => relative(projectRoot, filePath)),
    [],
  );
});

test("active app path does not import legacy style directories or CSS modules", () => {
  const codeFiles = activeCodeRoots.flatMap((root) =>
    walkFiles(root, (filePath) => filePath.endsWith(".ts") || filePath.endsWith(".tsx")),
  );
  codeFiles.push(...activeCodeFiles);

  const offenders = codeFiles.filter((filePath) => {
    const source = readFileSync(filePath, "utf8");
    return (
      source.includes(".module.css") ||
      source.includes("src/styles/") ||
      source.includes("presentation/styles") ||
      source.includes("../data/") ||
      source.includes("../../data/") ||
      source.includes("../styles/") ||
      source.includes("./PlatformShell.module.css")
    );
  });

  assert.deepEqual(
    offenders.map((filePath) => relative(projectRoot, filePath)),
    [],
  );
});

test("legacy root-level source trees stay outside the active src directory", () => {
  const presentLegacyRoots = forbiddenLegacyRoots
    .filter((directory) => existsSync(directory))
    .map((directory) => relative(projectRoot, directory));

  assert.deepEqual(presentLegacyRoots, []);
});

test("dead root css entry files have been removed", () => {
  assert.equal(existsSync(join(projectRoot, "App.css")), false);
  assert.equal(existsSync(join(projectRoot, "index.css")), false);
});
