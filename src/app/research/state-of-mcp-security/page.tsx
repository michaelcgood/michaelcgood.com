import type { Metadata } from "next";
import Link from "next/link";
import { guardrails, mcpStudy, person, SITE_URL } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { renderArticle } from "@/lib/markdown";
import { mcpStudyBody, mcpStudyData } from "@/lib/mcpStudy";
import { inlineChartSvg } from "@/lib/mcpCharts";
import JsonLd from "@/components/JsonLd";
import CopyButton from "@/components/CopyButton";
import { breadcrumbLd, graph, mcpStudyArticleLd } from "@/lib/jsonld";

const study = mcpStudyData();
const { review } = mcpStudy;
const base = pageMeta({
  title: mcpStudy.title,
  description: study.metaDescription,
  path: mcpStudy.path,
  og: "state-of-mcp-security",
  type: "article",
});

export const metadata: Metadata = {
  ...base,
  authors: [{ name: person.name, url: `${SITE_URL}/` }],
  openGraph: {
    ...base.openGraph,
    type: "article",
    publishedTime: mcpStudy.date,
    authors: [person.name],
    tags: mcpStudy.keywords,
  },
  // Highwire Press tags: read by Google Scholar, Zotero and citation managers.
  other: {
    citation_title: `${mcpStudy.title}: ${study.subtitle}`,
    citation_author: person.name,
    citation_publication_date: mcpStudy.date.replace(/-/g, "/"),
    citation_abstract_html_url: `${SITE_URL}${mcpStudy.path}`,
    citation_pdf_url: `${SITE_URL}${mcpStudy.pdfPath}`,
    citation_technical_report_institution: "michaelcgood.com",
    citation_language: "en",
  },
};

const url = `${SITE_URL}${mcpStudy.path}`;
const apa = `Good, M. (2026, December 16). ${mcpStudy.title}: ${study.subtitle}. ${url}`;
const bibtex = `@techreport{good2026stateofmcp,
  author      = {Good, Michael},
  title       = {${mcpStudy.title}: ${study.subtitle}},
  year        = {2026},
  month       = dec,
  institution = {michaelcgood.com},
  url         = {${url}}
}`;

export default function StateOfMcpSecurityPage() {
  const { lead, rest } = mcpStudyBody();
  const first = renderArticle(lead);
  const second = renderArticle(rest);
  const toc = [...first.toc, ...second.toc];
  const [primaryA, primaryB] = study.charts;
  return (
    <article className="container pt-14 md:pt-20" aria-labelledby="title">
      <JsonLd
        data={graph(
          mcpStudyArticleLd(),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Research", path: "/research/" },
            { name: "State of MCP Security (2026)", path: mcpStudy.path },
          ]),
        )}
      />
      <header className="max-w-4xl">
        <p className="eyebrow">Research study · MCP security · OWASP Agentic Top 10</p>
        <h1 id="title" className="h1 mt-4">{mcpStudy.title}</h1>
        <p className="lede mt-5">{study.subtitle}</p>
        <p className="mt-4">
          By <Link href="/" rel="author">{person.name}</Link>, {person.jobTitle}, {person.org.name} ·{" "}
          <time dateTime={mcpStudy.date}>{mcpStudy.dateDisplay}</time>
        </p>
        <div className="no-print mt-7 flex flex-wrap gap-3">
          <a href={mcpStudy.pdfPath} className="btn-primary" download>
            Download the white paper (PDF)
          </a>
          <a href={mcpStudy.benchmarkUrl} className="btn-secondary" rel="noopener">
            Reproduce the benchmark ↗
          </a>
          <a href={mcpStudy.remediationUrl} className="btn-secondary" rel="noopener">
            Rego v1 &amp; Cedar packs ↗
          </a>
        </div>
      </header>

      {/* Main finding and key figures */}
      <section aria-labelledby="finding" className="mt-12 max-w-4xl">
        <p className="eyebrow">Main finding</p>
        <h2 id="finding" className="h2 mt-3">{study.headline}</h2>
        <p className="mt-4 max-w-3xl text-muted">{study.cardText}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { c: study.summary.aggregate.e_policy_hook.flag_absent, t: "servers flagged for no externalized authorization decision" },
            { c: study.summary.aggregate.a_trifecta_strict.flag_trifecta_ungated, t: "servers flagged for combining private data, untrusted input and a way to send data out, with no per-tool check" },
            { c: study.summary.aggregate.c_remote_auth.flag_unauthenticated, t: "remote servers flagged for requiring no authentication" },
          ].map(({ c, t }) => (
            <div key={t} className="panel p-5">
              <dt className="sr-only">{t}</dt>
              <dd>
                <span className="h2 block">{c.n} of {c.of}</span>
                <span className="mt-2 block text-[15px] text-muted">{t}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-[15px] text-muted">
          The totals differ because not every check applies to every server: the scanner could read the tools of{" "}
          {study.summary.aggregate.a_trifecta_strict.flag_trifecta_ungated.of}, and{" "}
          {study.summary.aggregate.c_remote_auth.flag_unauthenticated.of} offer remote access. These are scanner results, not
          confirmed findings. <a href="#accuracy" className="text-accent underline">How accurate is the scanner?</a>
        </p>
      </section>

      {/* Citation block */}
      <section aria-labelledby="cite" className="panel mt-6 max-w-4xl p-6 md:p-8">
        <h2 id="cite" className="eyebrow">Citation</h2>
        <dl className="meta mt-5">
          <dt>Title</dt><dd>{mcpStudy.title}: {study.subtitle}</dd>
          <dt>Author</dt><dd>{person.name}, {person.jobTitle}, {person.org.name}</dd>
          <dt>Date</dt><dd><time dateTime={mcpStudy.date}>{mcpStudy.dateDisplay}</time></dd>
          <dt>Data</dt>
          <dd>
            {study.entries} servers, commits pinned {study.pinned}; scanner {study.summary.scanner_version};{" "}
            <a href={`${study.source.repository}/tree/${study.source.commit}/${study.source.path}`} rel="noopener" className="mono text-[14px]">
              raivana@{study.source.commit.slice(0, 12)}
            </a>
          </dd>
          <dt>Disclosure</dt><dd>{mcpStudy.disclosure}</dd>
          <dt>URL</dt><dd className="mono break-all text-[14px]">{url}</dd>
        </dl>
        <div className="mt-6 border-t border-rule pt-5">
          <p className="text-[15px]">{apa}</p>
          <div className="no-print mt-4 flex flex-wrap gap-2">
            <CopyButton text={apa} label="Copy APA" />
            <CopyButton text={bibtex} label="Copy BibTeX" />
            <a href={mcpStudy.mdPath} className="btn-ghost">View as Markdown</a>
          </div>
        </div>
      </section>

      <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Contents" className="toc no-print lg:sticky lg:top-6 lg:self-start">
          <p className="eyebrow mb-2">Contents</p>
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`}>{t.text}</a>
          ))}
          <a href="#accuracy">How accurate is the scanner?</a>
          <a href="#resources">Reproduce &amp; remediate</a>
        </nav>
        <div className="min-w-0">
          <div className="prose" dangerouslySetInnerHTML={{ __html: first.html }} />

          <div className="prose mt-10">
            {study.charts.map((c, i) => (
              <figure key={c.slug} className="chart-figure" aria-labelledby={`fig-${c.slug}`}>
                <figcaption id={`fig-${c.slug}`}>
                  <span className="eyebrow">Figure {i + 1}</span>
                  <span className="chart-title">{c.title}</span>
                  <span className="chart-sub">{c.subtitle}</span>
                </figcaption>
                <div dangerouslySetInnerHTML={{ __html: inlineChartSvg(c) }} />
                <p className="chart-links no-print">
                  <a href={mcpStudy.chartPath(c.slug, "svg")}>SVG</a>
                  {(c === primaryA || c === primaryB) && (
                    <>
                      {" · "}
                      <a href={mcpStudy.chartPath(c.slug, "png")} download>PNG 1200×675</a>
                    </>
                  )}
                </p>
              </figure>
            ))}
          </div>

          <div className="prose" dangerouslySetInnerHTML={{ __html: second.html }} />

          {/* Accuracy note, added after publication */}
          <section aria-labelledby="accuracy" className="panel mt-16 max-w-[68ch] p-6 md:p-8">
            <p className="eyebrow">
              Added <time dateTime={review.noted}>{review.notedDisplay}</time>
            </p>
            <h2 id="accuracy" className="h3 mt-3">How accurate is the scanner?</h2>
            <div className="prose mt-4">
              <p>
                I scanned {study.entries} servers with five kinds of check. One server can be flagged more than once, and
                an updated version of the scanner raised {review.totalFlags} flags in total. I reviewed a random sample of{" "}
                {review.sampled} by hand: 25 from the lethal-trifecta check and 10 from each of the other four.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Check</th><th scope="col">Accuracy (95% CI)</th>
                    <th scope="col">Right / wrong / unclear</th>
                  </tr>
                </thead>
                <tbody>
                  {review.checks.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th><td>{`${c.accuracy} (${c.ci})`}</td>
                      <td>{`${c.right} / ${c.wrong} / ${c.unclear}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                <strong>What this means for the main finding.</strong> One of the 10 authorization flags I checked was wrong,
                so 99 is at least one too high. The overall result still holds: most of these servers make no
                externalized authorization decision.
              </p>
              <p>
                <strong>Limits.</strong> I was the only reviewer, and I co-author the scanner. Accuracy leaves out the unclear
                flags, and the samples are small. I haven’t measured what the scanner misses. The report uses
                scanner {review.publishedScanner}; I reviewed flags from {review.reviewedScanner}, which fixed some false alarms. The same
                99 servers were flagged for authorization in both.
              </p>
              <p>
                The report, charts and PDF are unchanged since {mcpStudy.dateDisplay}.{" "}
                <a href={review.url} rel="noopener">See every flag I reviewed</a>.
              </p>
            </div>
          </section>

          <section aria-labelledby="resources" className="panel mt-16 max-w-[68ch] p-6 md:p-8">
            <h2 id="resources" className="eyebrow">Reproduce &amp; remediate</h2>
            <ul className="mt-4 space-y-3 text-[16px]">
              <li>
                <a href={mcpStudy.benchmarkUrl} rel="noopener">Reproducible benchmark on GitHub ↗</a>
                <span className="text-muted">: pinned corpus, deterministic scanner, locked results and the spot-check workbook.</span>
              </li>
              <li>
                <a href={mcpStudy.remediationUrl} rel="noopener">Rego v1 &amp; Cedar remediation packs ↗</a>
                <span className="text-muted">: free, Regal-clean, tested starter policies for the trifecta, auth-boundary and primitive failure modes.</span>
              </li>
              <li>
                <a href={mcpStudy.authzenGuideUrl} rel="noopener">OpenID AuthZEN 1.0 PDP guide ↗</a>
                <span className="text-muted">: run the decision point for COAZ-MCP tool-call requests with Rego or Cedar.</span>
              </li>
              <li>
                <a href={mcpStudy.pdfPath} download>White paper (PDF)</a>
                <span className="text-muted">: this report, print-styled.</span>
              </li>
              <li>
                <Link href={guardrails.path}>Deterministic guardrails at the MCP tool-call boundary</Link>
                <span className="text-muted">: the enforcement pattern behind the remediation blueprint, with a reproducible demo.</span>
              </li>
              <li>
            <a href="https://axorail.com/security/mcp-tool-annotations-and-unauthenticated-exposure/" rel="noopener">Related reading: Axorail on MCP tool annotations and unauthenticated exposure ↗</a>
            <span className="text-muted">: a complementary client-side view — 97,046 tools on 5,713 unauthenticated endpoints, where missing or misleading readOnlyHint annotations can feed client auto-approval; this study measures the server-side authorization decision behind the call.</span>
          </li>
            </ul>
          </section>
        </div>
      </div>

      <p className="print-only mt-10 text-[9pt]">Source: {url}</p>
    </article>
  );
}
