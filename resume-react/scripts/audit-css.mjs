import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const sourceRoot = join(process.cwd(), "src");
const approvedLargeFiles = new Map();
const validFileName = /\.(public|minimal|fluent|material|cyberpunk|foundation|component|pattern|page|utility|entry)\.css$/;
const failures = [];
const warnings = [];

function walk(directory, files = []) {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (path.endsWith(".css")) files.push(path);
  }
  return files;
}

for (const path of walk(sourceRoot)) {
  const projectPath = relative(sourceRoot, path);
  const source = readFileSync(path, "utf8");
  const lineCount = source.split("\n").length;

  if (!validFileName.test(path)) failures.push(`${projectPath}: invalid layered filename`);
  if (/!important\b/.test(source) && !projectPath.includes("/foundation/")) {
    failures.push(`${projectPath}: !important is prohibited outside Foundation`);
  }

  if (lineCount > 350) {
    const reason = approvedLargeFiles.get(projectPath);
    if (reason) warnings.push(`${projectPath}: ${lineCount} lines (${reason})`);
    else failures.push(`${projectPath}: ${lineCount} lines without an approved exception`);
  }

  if (projectPath.startsWith("shared/styles/") && /\.(?:pg|p)-(?:home|resume|blog|portfolio|showcase)(?:__|[-\s.{:#[])/.test(source)) {
    warnings.push(`${projectPath}: contains a feature-owned selector`);
  }
}

const mainSource = readFileSync(join(sourceRoot, "main.tsx"), "utf8");
if (/features\/.*\.css/.test(mainSource)) failures.push("main.tsx: feature CSS must be route-owned");

for (const warning of warnings) console.warn(`CSS audit warning: ${warning}`);
for (const failure of failures) console.error(`CSS audit error: ${failure}`);

if (failures.length) process.exitCode = 1;
else console.log(`CSS architecture audit passed with ${warnings.length} tracked warning(s).`);
