// Renders the running site to an A4 PDF with headless Chrome/Edge, using styles/print.css.
// Usage: npm run build && npm start   (in another terminal)   npm run pdf [url]
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const url = process.argv[2] ?? "http://localhost:3000/";
const out = resolve("public/TRINH-THIEN-HUU-Portfolio.pdf");
const MAX_MB = 10;

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("No Chrome/Edge found. Set CHROME_PATH.");

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--force-device-scale-factor=2", // makes next/image pick high-res sources for print
    "--virtual-time-budget=20000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "inherit" },
);

const mb = statSync(out).size / 1024 / 1024;
console.log(`PDF written: ${out} (${mb.toFixed(2)} MB)`);
if (mb >= MAX_MB) {
  console.error(`PDF is ${mb.toFixed(2)} MB, over the ${MAX_MB} MB limit.`);
  process.exit(1);
}
