/**
 * Static SVG charts for "State of MCP Security (2026)". Every bar is read from the locked results-summary.json:
 * nothing here holds a number of its own.
 *
 * Dependency-free on purpose: the Next build imports it for the page and the /charts/*.svg routes, and
 * scripts/export-mcp-study-assets.mjs imports it (Node type stripping) to render the 1200x675 PNGs.
 */

type Count = { n: number; of: number; pct: number | null };
type Summary = { aggregate: Record<string, Record<string, unknown>>; corpus_pinned_at: string };

export type Bar = { label: string; count: Count; note?: string };
export type ChartSpec = {
  slug: string;
  title: string;
  subtitle: string;
  alt: string;
  bars: Bar[];
};

function count(summary: Summary, section: string, key: string): Count {
  const v = summary.aggregate[section]?.[key] as Count | undefined;
  if (!v || typeof v.n !== "number" || typeof v.of !== "number") {
    throw new Error(`results-summary.json has no count at aggregate.${section}.${key}`);
  }
  return v;
}

export const pct = (c: Count) => (c.pct === null ? "n/a" : `${c.pct.toFixed(1)}%`);

export function chartSpecs(summary: Summary): ChartSpec[] {
  const remote = count(summary, "c_remote_auth", "flag_unauthenticated").of;
  const entries = count(summary, "e_policy_hook", "flag_absent").of;
  const specs: ChartSpec[] = [
    {
      slug: "policy-enforcement-trifecta-gap",
      title: "Policy enforcement and trifecta gap",
      subtitle: "Share of open-source MCP servers; trifecta rows use strict evidence over servers with extractable tools",
      alt: "",
      bars: [
        { label: "No external policy decision point or deciding hook", count: count(summary, "e_policy_hook", "flag_absent") },
        {
          label: "Two or more trifecta capabilities, no per-tool check",
          count: count(summary, "a_trifecta_strict", "flag_two_or_more_legs_ungated"),
        },
        {
          label: "All three trifecta capabilities, no per-tool check",
          count: count(summary, "a_trifecta_strict", "flag_trifecta_ungated"),
        },
      ],
    },
    {
      slug: "remote-mcp-auth-boundaries",
      title: `Remote MCP auth boundaries (n=${remote})`,
      subtitle: "Servers that offer an HTTP, SSE or Streamable HTTP transport",
      alt: "",
      bars: [
        { label: "No inbound authentication", count: count(summary, "c_remote_auth", "flag_unauthenticated") },
        { label: "One token unlocks every tool", count: count(summary, "c_remote_auth", "flag_all_or_nothing") },
        { label: "Authenticated, no audience (aud) check", count: count(summary, "c_remote_auth", "flag_missing_aud") },
        { label: "Authenticated, no expiry (exp) check", count: count(summary, "c_remote_auth", "flag_missing_exp") },
        { label: "Per-tool scope enforced", count: count(summary, "c_remote_auth", "per_tool_scope"), note: "control present" },
      ],
    },
    {
      slug: "nhi-credentials-unbounded-primitives",
      title: `NHI credentials and unbounded primitives (n=${entries})`,
      subtitle: "Share of open-source MCP servers",
      alt: "",
      bars: [
        {
          label: "Static credentials, no short-lived exchange or expiry",
          count: count(summary, "b_static_credentials", "flag_static_without_short_lived"),
        },
        {
          label: "Any unbounded primitive (shell, filesystem, raw SQL, broad OAuth scope)",
          count: count(summary, "d_unbounded_primitives", "any"),
        },
      ],
    },
  ];
  for (const s of specs) {
    s.alt = `${s.title}. ${s.bars.map((b) => `${b.label}: ${pct(b.count)} (${b.count.n} of ${b.count.of})`).join("; ")}.`;
  }
  return specs;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Light-mode site palette, for stand-alone files (SVG downloads and PNGs) that cannot read the page's CSS. */
const LIGHT = { paper: "#fbfaf7", ink: "#111214", muted: "#55585f", track: "#e3e0d8", bar: "#1f3fae", control: "#55585f" };
const SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const SERIF = "'Source Serif 4', Georgia, 'Times New Roman', serif";
const MONO = "'JetBrains Mono', ui-monospace, Menlo, monospace";

function rows(spec: ChartSpec, x: number, y0: number, w: number, rowH: number, f: { label: number; bar: number; theme: "css" | "light" }) {
  const fill = (k: keyof typeof LIGHT) => (f.theme === "css" ? `class="c-${k}"` : `fill="${LIGHT[k]}"`);
  return spec.bars
    .map((b, i) => {
      const y = y0 + i * rowH;
      const barY = y + f.label * 0.5;
      const frac = b.count.pct === null ? 0 : b.count.pct / 100;
      const bw = Math.max(frac * w, frac > 0 ? 6 : 0);
      const value = `${pct(b.count)}`;
      const of = `${b.count.n}/${b.count.of}${b.note ? ` · ${b.note}` : ""}`;
      return `<g><title>${esc(`${b.label}: ${value} (${b.count.n} of ${b.count.of})`)}</title>
  <text x="${x}" y="${y}" font-size="${f.label}" ${fill("ink")} font-family="${SANS}">${esc(b.label)}</text>
  <text x="${x + w}" y="${y}" font-size="${f.label}" text-anchor="end" font-family="${SANS}"><tspan font-weight="700" ${fill("ink")}>${value}</tspan><tspan dx="${f.label * 0.4}" ${fill("muted")}>${of}</tspan></text>
  <rect x="${x}" y="${barY}" width="${w}" height="${f.bar}" rx="4" ${fill("track")}/>
  <rect x="${x}" y="${barY}" width="${bw.toFixed(1)}" height="${f.bar}" rx="4" ${fill(b.note ? "control" : "bar")}/>
</g>`;
    })
    .join("\n");
}

/** Inline SVG for the web page: colours come from the site's CSS tokens, so it follows light, dark and print. */
export function inlineChartSvg(spec: ChartSpec) {
  const w = 680;
  const label = 15;
  const bar = 14;
  const rowH = 62;
  const h = spec.bars.length * rowH + 4;
  const id = `chart-${spec.slug}`;
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-labelledby="${id}-desc" xmlns="http://www.w3.org/2000/svg">
<desc id="${id}-desc">${esc(spec.alt)}</desc>
${rows(spec, 0, label + 2, w, rowH, { label, bar, theme: "css" })}
</svg>`;
}

/** Stand-alone 1200x675 SVG with title and source line: the downloadable file and the PNG source. */
export function standaloneChartSvg(spec: ChartSpec, corpus: { entries: number; pinned: string }) {
  const W = 1200;
  const H = 675;
  const pad = 72;
  const top = 214;
  const bottom = 76;
  const avail = H - top - bottom;
  const barH = spec.bars.length > 3 ? 20 : 26;
  const rowH = Math.min(avail / spec.bars.length, 150);
  const y0 = top + (avail - rowH * spec.bars.length) / 2 + 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.alt)}">
<rect width="${W}" height="${H}" fill="${LIGHT.paper}"/>
<rect width="${W}" height="12" fill="${LIGHT.bar}"/>
<text x="${pad}" y="80" font-family="${MONO}" font-size="18" letter-spacing="3" fill="${LIGHT.muted}">STATE OF MCP SECURITY · 2026</text>
<text x="${W - pad}" y="80" text-anchor="end" font-family="${SANS}" font-size="18" font-weight="700" fill="${LIGHT.ink}">michaelcgood.com/research/state-of-mcp-security</text>
<text x="${pad}" y="140" font-family="${SERIF}" font-size="46" font-weight="700" fill="${LIGHT.ink}">${esc(spec.title)}</text>
<text x="${pad}" y="182" font-family="${SANS}" font-size="21" fill="${LIGHT.muted}">${esc(spec.subtitle)}</text>
${rows(spec, pad, y0, W - 2 * pad, rowH, { label: 24, bar: barH, theme: "light" })}
<line x1="${pad}" x2="${W - pad}" y1="${H - 62}" y2="${H - 62}" stroke="${LIGHT.track}" stroke-width="1"/>
<text x="${pad}" y="${H - 32}" font-family="${SANS}" font-size="18" fill="${LIGHT.muted}">Source: deterministic static audit of ${corpus.entries} open-source MCP servers, commits pinned ${esc(corpus.pinned)}.</text>
</svg>
`;
}
