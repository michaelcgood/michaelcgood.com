#!/usr/bin/env node
// Render the State of MCP Security downloadables from the built site, with headless Chrome:
//
//   npm run build && node scripts/export-mcp-study-assets.mjs && npm run build
//
// - public/research/state-of-mcp-security/charts/<slug>-1200x675.png  (the two primary charts, for social posts)
// - public/research/state-of-mcp-security/state-of-mcp-security-2026.pdf  (the page's print stylesheet)
//
// Both are rendered from out/, so they show exactly what the page and the /charts/*.svg routes show. The second
// build copies them into out/.
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.join(root, "out");
const pub = path.join(root, "public/research/state-of-mcp-security");
const CHROME =
  process.env.CHROME ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(
    (p) => fs.existsSync(p),
  );
if (!CHROME) throw new Error("Chrome not found; set CHROME=/path/to/chrome");
if (!fs.existsSync(path.join(out, "research/state-of-mcp-security/index.html"))) {
  throw new Error("out/ has no study page: run `npm run build` first");
}
const PRIMARY = ["policy-enforcement-trifecta-gap", "remote-mcp-auth-boundaries"];
const TYPES = { ".html": "text/html", ".svg": "image/svg+xml", ".css": "text/css", ".js": "text/javascript",
  ".woff2": "font/woff2", ".png": "image/png", ".txt": "text/plain", ".json": "application/json" };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(out, p);
  if (!file.startsWith(out) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const profile = fs.mkdtempSync(path.join(root, ".chrome-profile-"));
// Async on purpose: a synchronous spawn would block the event loop and the server above could never answer.
const run = promisify(execFile);
// Success is a freshly written, non-empty output file: some Chrome builds (an x64 build under Rosetta, for one)
// write the file and then crash in teardown with a non-zero exit.
async function chrome(outFile, ...args) {
  fs.rmSync(outFile, { force: true });
  let error;
  try {
    await run(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`,
      "--hide-scrollbars", "--force-color-profile=srgb", ...args], { timeout: 120_000 });
  } catch (e) {
    error = e;
  }
  if (!fs.existsSync(outFile) || fs.statSync(outFile).size === 0) {
    throw new Error(`Chrome did not write ${outFile}: ${error?.message?.split("\n")[0] ?? "no output"}`);
  }
}

// Chrome records its user agent as the PDF Creator, which readers show as the author. Replace the document info
// with an incremental update (a new revision of the Info object, a new xref section and trailer appended to the
// file), so Chrome's subset fonts and page content are left byte for byte as they were.
function setPdfMetadata(file, info) {
  const pdf = fs.readFileSync(file);
  const tail = pdf.subarray(Math.max(0, pdf.length - 2048)).toString("latin1");
  const trailer = tail.slice(tail.lastIndexOf("trailer"));
  const size = trailer.match(/\/Size (\d+)/)?.[1];
  const root = trailer.match(/\/Root (\d+ \d+ R)/)?.[1];
  const infoRef = trailer.match(/\/Info (\d+) (\d+) R/);
  const prev = tail.match(/startxref\s+(\d+)\s+%%EOF\s*$/)?.[1];
  if (!size || !root || !infoRef || !prev) throw new Error("unexpected PDF trailer; cannot set metadata");
  const str = (v) => `(${v.replace(/[\\()]/g, (c) => `\\${c}`)})`;
  const dict = Object.entries(info).map(([k, v]) => `/${k} ${str(v)}`).join(" ");
  const obj = `${infoRef[1]} ${infoRef[2]} obj\n<< ${dict} >>\nendobj\n`;
  const objOffset = pdf.length + 1;
  const xrefOffset = objOffset + Buffer.byteLength(obj, "latin1");
  const update =
    `\n${obj}xref\n0 1\n0000000000 65535 f \n${infoRef[1]} 1\n${String(objOffset).padStart(10, "0")} ${infoRef[2].padStart(5, "0")} n \n` +
    `trailer\n<< /Size ${size} /Root ${root} /Info ${infoRef[1]} ${infoRef[2]} R /Prev ${prev} >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  fs.writeFileSync(file, Buffer.concat([pdf, Buffer.from(update, "latin1")]));
}

try {
  fs.mkdirSync(path.join(pub, "charts"), { recursive: true });
  for (const slug of PRIMARY) {
    const png = path.join(pub, "charts", `${slug}-1200x675.png`);
    await chrome(png, "--window-size=1200,675", "--force-device-scale-factor=1", `--screenshot=${png}`,
      `${base}/research/state-of-mcp-security/charts/${slug}.svg`);
    console.log(`wrote ${path.relative(root, png)}`);
  }
  const pdf = path.join(pub, "state-of-mcp-security-2026.pdf");
  await chrome(pdf, "--no-pdf-header-footer", "--virtual-time-budget=10000", `--print-to-pdf=${pdf}`,
    `${base}/research/state-of-mcp-security/`);
  const report = fs.readFileSync(path.join(root, "src/content/state-of-mcp-security/REPORT.md"), "utf8");
  const subtitle = report.match(/^\*\*(Auditing [^*]+)\*\*$/m)?.[1];
  if (!subtitle) throw new Error("REPORT.md: subtitle line not found");
  setPdfMetadata(pdf, {
    Title: `State of MCP Security (2026): ${subtitle}`,
    Author: "Michael Good",
    Subject: "A deterministic static audit of open-source MCP servers, with Rego v1 and Cedar remediation packs",
    Keywords: "MCP security, AI agent authorization, lethal trifecta, non-human identity, OpenID AuthZEN, Rego, Cedar",
    Creator: "michaelcgood.com",
    Producer: "Skia/PDF",
    CreationDate: "D:20261216000000Z",
  });
  console.log(`wrote ${path.relative(root, pdf)}`);
} finally {
  server.close();
  fs.rmSync(profile, { recursive: true, force: true });
}
