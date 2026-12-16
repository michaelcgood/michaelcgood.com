#!/usr/bin/env node
// Copy the locked "State of MCP Security (2026)" study from a raivana commit, byte for byte.
//
//   node scripts/sync-mcp-study.mjs ~/Documents/raivana [commit]   # default commit: main
//
// Writes src/content/state-of-mcp-security/{REPORT.md,results-summary.json,source.json}. source.json records the
// commit and the SHA-256 of each file; src/lib/mcpStudy.ts refuses to build if the files no longer match it.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const [repo, ref = "main"] = process.argv.slice(2);
if (!repo) {
  console.error("usage: node scripts/sync-mcp-study.mjs <path to raivana checkout> [commit]");
  process.exit(2);
}
const git = (...args) => execFileSync("git", ["-C", repo, ...args], { maxBuffer: 64 << 20 });
const commit = git("rev-parse", `${ref}^{commit}`).toString().trim();
const outDir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "src/content/state-of-mcp-security");
fs.mkdirSync(outDir, { recursive: true });

const files = {};
for (const name of ["REPORT.md", "results-summary.json"]) {
  const bytes = git("show", `${commit}:benchmarks/mcp-top-100/${name}`);
  fs.writeFileSync(path.join(outDir, name), bytes);
  files[name] = createHash("sha256").update(bytes).digest("hex");
}
const source = {
  repository: "https://github.com/michaelcgood/raivana",
  path: "benchmarks/mcp-top-100",
  commit,
  files,
};
fs.writeFileSync(path.join(outDir, "source.json"), JSON.stringify(source, null, 2) + "\n");
console.log(`synced REPORT.md and results-summary.json from ${commit.slice(0, 12)}`);
