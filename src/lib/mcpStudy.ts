import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { chartSpecs, pct, standaloneChartSvg } from "@/lib/mcpCharts";

/**
 * The locked "State of MCP Security (2026)" study, as copied by scripts/sync-mcp-study.mjs. The build fails if
 * REPORT.md or results-summary.json differ by a single byte from the SHA-256 recorded in source.json, so the
 * page can never show a number the locked results do not contain.
 */
const DIR = path.join(process.cwd(), "src/content/state-of-mcp-security");

type Source = { repository: string; path: string; commit: string; files: Record<string, string> };

function locked(name: string, source: Source) {
  const bytes = fs.readFileSync(path.join(DIR, name));
  const digest = createHash("sha256").update(bytes).digest("hex");
  if (digest !== source.files[name]) {
    throw new Error(`${name} does not match source.json (${digest}); re-run scripts/sync-mcp-study.mjs`);
  }
  return bytes.toString("utf8");
}

let cache: ReturnType<typeof load> | undefined;

function load() {
  const source = JSON.parse(fs.readFileSync(path.join(DIR, "source.json"), "utf8")) as Source;
  const report = locked("REPORT.md", source);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const summary = JSON.parse(locked("results-summary.json", source)) as any;
  const agg = summary.aggregate;
  const entries: number = agg.entries_in_corpus;
  const pinned: string = String(summary.corpus_pinned_at).slice(0, 10);
  const blob = `${source.repository}/blob/${source.commit}/${source.path}`;

  // The report's own subtitle line ("**Auditing the top N ...**") is the page's subtitle.
  const subtitleMatch = report.match(/^\*\*(Auditing [^*]+)\*\*$/m);
  if (!subtitleMatch) throw new Error("REPORT.md: subtitle line not found");
  const subtitle = subtitleMatch[1];

  const e = agg.e_policy_hook.flag_absent;
  const tri = agg.a_trifecta_strict.flag_trifecta_ungated;
  const unauth = agg.c_remote_auth.flag_unauthenticated;
  const allOrNothing = agg.c_remote_auth.flag_all_or_nothing;
  const abstract =
    `A deterministic static audit of ${entries} widely used open-source MCP servers, pinned to exact commits on ${pinned}. ` +
    `${e.n} of ${e.of} make no externalized authorization decision; ${tri.n} of ${tri.of} with extractable tools expose all three ` +
    `lethal-trifecta capabilities with no per-tool check; of ${unauth.of} remote servers, ${unauth.n} have no inbound ` +
    `authentication and ${allOrNothing.n} let one token unlock every tool. Includes the reproducible scanner, the locked ` +
    `results, and free Rego v1 and Cedar remediation packs.`;
  const metaDescription =
    `${pct(e)} of ${entries} open-source MCP servers make no externalized authorization decision; ${pct(tri)} expose an ungated ` +
    `lethal trifecta. A reproducible, deterministic audit with Rego v1 and Cedar remediation packs.`;
  const ogTitle = `${e.n} of ${e.of} open-source MCP servers make no externalized authorization decision`;

  return { source, report, summary, entries, pinned, blob, subtitle, abstract, metaDescription, ogTitle, charts: chartSpecs(summary) };
}

export function mcpStudyData() {
  return (cache ??= load());
}

/**
 * The report body for the page: the document's own title, subtitle and byline are dropped (the page header shows
 * them) and links relative to the benchmark folder point at the pinned commit on GitHub. Text and numbers are
 * otherwise exactly as locked. Split before section 1 so the charts sit right after the headline scorecard.
 */
export function mcpStudyBody() {
  const { report, blob } = mcpStudyData();
  const drop = [/^# State of MCP Security \(2026\)\n\n/m, /^\*\*Auditing [^*]+\*\*\n\n/m, /^Michael Good · corpus pinned [^\n]*\n[^\n]*\n\n/m];
  let md = report;
  for (const re of drop) {
    if (!re.test(md)) throw new Error(`REPORT.md: expected header line ${re} not found`);
    md = md.replace(re, "");
  }
  md = md.replace(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g, (_, rel: string) => `](${blob}/${rel})`);
  const marker = "\n## 1. Methodology";
  const at = md.indexOf(marker);
  if (at < 0) throw new Error("REPORT.md: section 1 not found");
  return { lead: md.slice(0, at), rest: md.slice(at + 1) };
}

/** A stand-alone 1200x675 chart, for the /research/state-of-mcp-security/charts/<slug>.svg routes. */
export function chartSvgResponse(slug: string) {
  const { charts, entries, pinned } = mcpStudyData();
  const spec = charts.find((c) => c.slug === slug);
  if (!spec) throw new Error(`no chart ${slug}`);
  return new Response(standaloneChartSvg(spec, { entries, pinned }), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
