// Builds the site with RESUME_PRINT=1 (which turns on the private /resume/sheet
// page), renders that page and prints it to exports/resume-website.pdf
// with a locally installed Chrome or Edge (headless). The PDF stays out of
// /public, so it is only shared when you email it to someone who asks.
//
// Usage: npm run resume:pdf

import { spawn, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

const PORT = 3123;
const URL = `http://localhost:${PORT}/resume/sheet`;
const OUT = resolve("exports/resume-website.pdf");
const env = { ...process.env, RESUME_PRINT: "1" };

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

mkdirSync(resolve("exports"), { recursive: true });
execFileSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env });

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
  stdio: "ignore",
  env,
});

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(URL);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not start on ${URL}`);
}

try {
  await waitForServer();
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--print-to-pdf-no-header",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${OUT}`,
    URL,
  ], { stdio: "ignore" });
  console.log(`Saved ${OUT} (${Math.round(statSync(OUT).size / 1024)} KB)`);
} finally {
  server.kill();
}
