import type { Metadata } from "next";
import Link from "next/link";
import { guardrails, mcpStudy, nccoe, links, person, SITE_URL } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { readContent, renderArticle } from "@/lib/markdown";
import JsonLd from "@/components/JsonLd";
import PrintButton from "@/components/PrintButton";
import CopyButton from "@/components/CopyButton";
import { breadcrumbLd, graph, guardrailsArticleLd } from "@/lib/jsonld";

const base = pageMeta({
  title: guardrails.shortTitle,
  description: guardrails.metaDescription,
  path: guardrails.path,
  og: "guardrails",
  type: "article",
});

export const metadata: Metadata = {
  ...base,
  authors: [{ name: person.name, url: `${SITE_URL}/` }],
  openGraph: {
    ...base.openGraph,
    type: "article",
    publishedTime: guardrails.date,
    authors: [person.name],
    tags: guardrails.keywords,
  },
  // Highwire Press tags: read by Google Scholar, Zotero and citation managers.
  other: {
    citation_title: guardrails.title,
    citation_author: person.name,
    citation_publication_date: guardrails.date.replace(/-/g, "/"),
    citation_abstract_html_url: `${SITE_URL}${guardrails.path}`,
    citation_language: "en",
  },
};

const url = `${SITE_URL}${guardrails.path}`;
const apa = `Good, M. (2026, December 11). ${guardrails.title}: ${guardrails.subtitle}. ${url}`;
const bibtex = `@misc{good2026mcpguardrails,
  author       = {Good, Michael},
  title        = {${guardrails.title}: ${guardrails.subtitle}},
  year         = {2026},
  month        = dec,
  howpublished = {\\url{${url}}}
}`;

export default function GuardrailsPage() {
  const { html, toc } = renderArticle(readContent(guardrails.contentFile));
  return (
    <article className="container pt-14 md:pt-20" aria-labelledby="title">
      <JsonLd
        data={graph(
          guardrailsArticleLd(),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Research", path: "/research/" },
            { name: "MCP deterministic guardrails", path: guardrails.path },
          ]),
        )}
      />
      <header className="max-w-4xl">
        <p className="eyebrow">OWASP ASI02 · ASI03 · MCP security</p>
        <h1 id="title" className="h1 mt-4">{guardrails.title}</h1>
        <p className="lede mt-5">{guardrails.subtitle}</p>
        <p className="mt-4">
          By <Link href="/" rel="author">{person.name}</Link>, {person.jobTitle}, {person.org.name} ·{" "}
          <time dateTime={guardrails.date}>{guardrails.dateDisplay}</time>
        </p>
      </header>

      {/* Citation block */}
      <section aria-labelledby="cite" className="panel mt-10 max-w-4xl p-6 md:p-8">
        <h2 id="cite" className="eyebrow">Citation</h2>
        <dl className="meta mt-5">
          <dt>Title</dt><dd>{guardrails.title}</dd>
          <dt>Author</dt><dd>{person.name}, {person.jobTitle}, {person.org.name}</dd>
          <dt>Date</dt><dd><time dateTime={guardrails.date}>{guardrails.dateDisplay}</time></dd>
          <dt>Scope</dt><dd>{guardrails.scope}</dd>
          <dt>Disclosure</dt><dd>{guardrails.disclosure}</dd>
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
        <a href={guardrails.mdPath} className="btn-secondary">
          View as Markdown
        </a>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Contents" className="toc no-print lg:sticky lg:top-6 lg:self-start">
          <p className="eyebrow mb-2">Contents</p>
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`}>{t.text}</a>
          ))}
          <a href="#related">Related</a>
        </nav>
        <div className="min-w-0">
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

          <section aria-labelledby="related" className="panel mt-16 max-w-[68ch] p-6 md:p-8">
            <h2 id="related" className="eyebrow">Related</h2>
            <ul className="mt-4 space-y-3 text-[16px]">
              <li>
                <Link href={mcpStudy.path}>{mcpStudy.title}</Link>
                <span className="text-muted">: a deterministic audit of open-source MCP servers measuring how often this boundary is missing, with Rego v1 and Cedar remediation packs.</span>
              </li>
              <li>
                <Link href={nccoe.path}>NIST NCCoE technical comment on AI agent identity and authorization</Link>
                <span className="text-muted">: the same per-call authorization model, submitted as input to NIST.</span>
              </li>
              <li>
                <a href={links.raivanaReport} rel="noopener">Live Raivana sample output ↗</a>
                <span className="text-muted">: the trifecta transcript, guard log and compiled policy from this article.</span>
              </li>
              <li>
                <a href={links.raivanaRepo} rel="noopener">Raivana on GitHub ↗</a>
                <span className="text-muted">: the Apache-2.0 reference implementation; run <code className="mono text-[14px]">raivana demo-trifecta</code> to reproduce.</span>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <p className="print-only mt-10 text-[9pt]">Source: {url}</p>
    </article>
  );
}
