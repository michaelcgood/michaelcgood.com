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

      {/* Key figures */}
      <section aria-labelledby="key" className="mt-10 max-w-4xl">
        <h2 id="key" className="sr-only">Key figures</h2>
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            { c: study.summary.aggregate.a_trifecta_strict.flag_trifecta_ungated, t: "servers flagged for an ungated lethal trifecta" },
            { c: study.summary.aggregate.c_remote_auth.flag_unauthenticated, t: "remote servers flagged for no inbound authentication" },
            { c: { n: review.held, of: review.sampled }, t: "sampled flags held up in a later human review" },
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
      </section>

      {/* Correction note */}
      <section aria-labelledby="correction" className="panel mt-6 max-w-4xl p-6 md:p-8">
        <h2 id="correction" className="eyebrow">Correction · <time dateTime={review.noted}>{review.notedDisplay}</time></h2>
        <div className="prose mt-5">
          <p>
            <strong>Read the counts in this report as scanner flags, not confirmed findings.</strong> After publication
            I reviewed a random sample of {review.sampled} flags by hand. {review.held} held up,{" "}
            {review.falsePositive} were false positives and {review.unclear} were unclear.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Check</th><th scope="col">Precision (95% CI)</th><th scope="col">Held</th>
                <th scope="col">False</th><th scope="col">Unclear</th>
              </tr>
            </thead>
            <tbody>
              {review.checks.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}</th><td>{`${c.precision} (${c.ci})`}</td><td>{c.held}</td>
                  <td>{c.falsePositive}</td><td>{c.unclear}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>
            <li>
              <strong>The “99 of 100” figure is not verified.</strong> Of the 10 “no policy hook” flags I sampled, one
              was a false positive and one was unclear. I no longer use that figure as the headline.
            </li>
            <li>
              <strong>The scanner changed in between.</strong> The report uses scanner {review.publishedScanner}. The review
              measured {review.reviewedScanner}, which fixed several false-positive patterns, so the precision of the
              published run was not measured directly.
            </li>
            <li>
              <strong>Limits of the review.</strong> I was the only reviewer and I co-author the scanner. Unclear flags are
              left out of precision, the samples are small, and what the scanner misses has not been measured.
            </li>
          </ul>
          <p>
            The report text, charts, PDF and Markdown are the original {mcpStudy.dateDisplay} version, unchanged. The{" "}
            <a href={review.url} rel="noopener">reviewed flags and labels</a> are public.
          </p>
        </div>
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
            </ul>
          </section>
        </div>
      </div>

      <p className="print-only mt-10 text-[9pt]">Source: {url}</p>
    </article>
  );
}
