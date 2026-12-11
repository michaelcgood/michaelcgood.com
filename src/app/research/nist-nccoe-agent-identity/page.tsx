import type { Metadata } from "next";
import Link from "next/link";
import { nccoe, person, SITE_URL } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { readContent, renderArticle } from "@/lib/markdown";
import JsonLd from "@/components/JsonLd";
import PrintButton from "@/components/PrintButton";
import CopyButton from "@/components/CopyButton";
import { breadcrumbLd, graph, techArticleLd } from "@/lib/jsonld";

const base = pageMeta({
  title: nccoe.shortTitle,
  description: nccoe.metaDescription,
  path: nccoe.path,
  og: "nccoe",
  type: "article",
});

export const metadata: Metadata = {
  ...base,
  authors: [{ name: person.name, url: `${SITE_URL}/` }],
  openGraph: {
    ...base.openGraph,
    type: "article",
    publishedTime: nccoe.date,
    authors: [person.name],
    tags: nccoe.keywords,
  },
  // Highwire Press tags: read by Google Scholar, Zotero and citation managers.
  other: {
    citation_title: nccoe.title,
    citation_author: person.name,
    citation_publication_date: nccoe.date.replace(/-/g, "/"),
    citation_technical_report_institution: "NIST National Cybersecurity Center of Excellence",
    citation_abstract_html_url: `${SITE_URL}${nccoe.path}`,
    citation_language: "en",
  },
};

const url = `${SITE_URL}${nccoe.path}`;
const apa = `Good, M. (2026, December 11). ${nccoe.title} [Technical comment submitted to the NIST National Cybersecurity Center of Excellence]. ${url}`;
const bibtex = `@techreport{good2026nccoe,
  author      = {Good, Michael},
  title       = {${nccoe.title}},
  institution = {Technical comment submitted to the NIST National Cybersecurity Center of Excellence (NCCoE)},
  year        = {2026},
  month       = dec,
  url         = {${url}}
}`;

export default function NccoePage() {
  const { html, toc } = renderArticle(readContent("nccoe-submission.md"));
  return (
    <article className="container pt-14 md:pt-20" aria-labelledby="title">
      <JsonLd
        data={graph(
          techArticleLd(),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Research", path: "/research/" },
            { name: "NIST NCCoE technical comment", path: nccoe.path },
          ]),
        )}
      />
      <header className="max-w-4xl">
        <p className="eyebrow">NIST NCCoE · Technical comment</p>
        <h1 id="title" className="h1 mt-4">
          Technical comment on <em>Accelerating the Adoption of Software and Artificial
          Intelligence Agent Identity and Authorization</em>
        </h1>
        <p className="lede mt-5">NCCoE concept paper, February 5, 2026</p>
        <p className="mt-4">
          By <Link href="/" rel="author">{person.name}</Link>, {person.jobTitle}, {person.org.name} ·{" "}
          <time dateTime={nccoe.date}>{nccoe.dateDisplay}</time>
        </p>
      </header>

      {/* Citation block */}
      <section aria-labelledby="cite" className="panel mt-10 max-w-4xl p-6 md:p-8">
        <h2 id="cite" className="eyebrow">Citation</h2>
        <dl className="meta mt-5">
          <dt>Title</dt><dd>{nccoe.title}</dd>
          <dt>Author</dt><dd>{person.name}, {person.jobTitle}, {person.org.name}</dd>
          <dt>Submitted to</dt><dd>{nccoe.submittedTo} (<span className="mono text-[14px]">{nccoe.submittedToEmail}</span>)</dd>
          <dt>Date</dt><dd><time dateTime={nccoe.date}>{nccoe.dateDisplay}</time></dd>
          <dt>Reference</dt><dd>{nccoe.reference}</dd>
          <dt>Addresses</dt><dd>{nccoe.sections}</dd>
          <dt>URL</dt><dd className="mono break-all text-[14px]">{url}</dd>
        </dl>
        <div className="mt-6 border-t border-rule pt-5">
          <p className="text-[15px]">{apa}</p>
          <div className="no-print mt-4 flex flex-wrap gap-2">
            <CopyButton text={apa} label="Copy APA" />
            <CopyButton text={bibtex} label="Copy BibTeX" />
          </div>
        </div>
      </section>

      <div className="no-print mt-6 flex max-w-4xl flex-wrap gap-3">
        <PrintButton />
        <a href="/research/nist-nccoe-agent-identity.md" className="btn-secondary">
          View as Markdown
        </a>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Contents" className="toc no-print lg:sticky lg:top-6 lg:self-start">
          <p className="eyebrow mb-2">Contents</p>
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`}>{t.text}</a>
          ))}
        </nav>
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      <p className="print-only mt-10 text-[9pt]">Source: {url}</p>
    </article>
  );
}
