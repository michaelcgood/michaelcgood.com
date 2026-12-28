import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { mcpStudy } from "@/content/site";
import { chartSpecs, standaloneChartSvg } from "@/lib/mcpCharts";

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

  const tri = agg.a_trifecta_strict.flag_trifecta_ungated;
  const unauth = agg.c_remote_auth.flag_unauthenticated;
  const { review } = mcpStudy;
  // The review constants describe this exact scanner run; a re-sync to newer results must update them too.
  if (summary.scanner_version !== review.publishedScanner) {
    throw new Error(`mcpStudy.review describes scanner ${review.publishedScanner}, results are ${summary.scanner_version}`);
  }
  const abstract =
    `A deterministic static audit of ${entries} widely used open-source MCP servers, pinned to exact commits on ${pinned}. ` +
    `The scanner flagged ${tri.n} of ${tri.of} servers with extractable tools for exposing all three lethal-trifecta capabilities ` +
    `with no per-tool check, and ${unauth.n} of ${unauth.of} remote servers for having no inbound authentication. The author later ` +
    `reviewed a random sample of ${review.sampled} flags from an updated scanner: ${review.held} held, ${review.falsePositive} were ` +
    `false positives and ${review.unclear} were unclear, so these counts are scanner flags, not confirmed findings. Includes the ` +
    `reproducible scanner, the locked results, and free Rego v1 and Cedar remediation packs.`;
  const metaDescription =
    `A static audit of ${entries} open-source MCP servers. ${tri.n} of ${tri.of} were flagged for an ungated lethal trifecta; ` +
    `${review.held} of ${review.sampled} sampled flags held up in human review.`;
  const ogTitle =
    `An audit of ${entries} open-source MCP servers, and of the scanner itself: ` +
    `${review.held} of ${review.sampled} sampled flags held up`;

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
