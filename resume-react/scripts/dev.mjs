import { spawn } from "node:child_process";
import { createServer } from "node:net";

async function availablePort(port) {
  return new Promise((resolve) => {
    const probe = createServer();
    probe.once("error", () => resolve(false));
    probe.listen(port, "localhost", () => probe.close(() => resolve(true)));
  });
}

let vitePort = 5173;
while (vitePort < 5200 && !(await availablePort(vitePort))) vitePort += 1;
if (vitePort === 5200) throw new Error("No available local development port between 5173 and 5199.");
const viteOrigin = `http://localhost:${vitePort}`;

const processes = [
  spawn(process.execPath, ["--experimental-strip-types", "server/index.ts"], { stdio: "inherit", env: { ...process.env, APPROVED_LOCAL_ORIGINS: `${viteOrigin},http://127.0.0.1:${vitePort}`, PDF_RENDER_BASE_URL: viteOrigin } }),
  spawn(process.execPath, ["node_modules/vite/bin/vite.js", "--host", "localhost", "--port", String(vitePort), "--strictPort"], { stdio: "inherit" }),
];

function stop() { for (const child of processes) if (child.exitCode === null) child.kill("SIGTERM"); }
for (const child of processes) {
  child.on("error", (error) => { console.error(error); stop(); process.exitCode = 1; });
  child.on("exit", (code) => { stop(); if (code && code !== 0) process.exitCode = code; });
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
