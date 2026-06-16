const { readdirSync } = require("node:fs");
const { join } = require("node:path");
const { spawnSync } = require("node:child_process");

const testsDir = join(process.cwd(), "node_modules/.tmp/test-dist/tests");
const testFiles = readdirSync(testsDir)
  .filter((file) => file.endsWith(".test.js"))
  .map((file) => join(testsDir, file));

const result = spawnSync(process.execPath, ["--test", ...testFiles], {
  stdio: "inherit",
});

process.exit(result.status ?? 1);
