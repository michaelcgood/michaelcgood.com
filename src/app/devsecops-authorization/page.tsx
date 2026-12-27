import type { Metadata } from "next";
import Link from "next/link";
import { devsecops, guardrails, links, person, SITE_URL } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { readContent, renderArticle } from "@/lib/markdown";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, devsecopsPostLd, graph } from "@/lib/jsonld";

const base = pageMeta({
  title: devsecops.title,
  description: devsecops.metaDescription,
  path: devsecops.path,
  og: "devsecops-authorization",
  type: "article",
});

export const metadata: Metadata = {
  ...base,
  authors: [{ name: person.name, url: `${SITE_URL}/` }],
  openGraph: {
    ...base.openGraph,
    type: "article",
    publishedTime: devsecops.date,
    modifiedTime: devsecops.republished,
    authors: [person.name],
  },
};

export default function DevSecOpsAuthorizationPage() {
  const { html } = renderArticle(readContent(devsecops.contentFile));
  return (
    <article className="container pt-14 md:pt-20" aria-labelledby="title">
      <JsonLd
        data={graph(
          devsecopsPostLd(),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Research", path: "/research/" },
            { name: devsecops.title, path: devsecops.path },
          ]),
        )}
      />
      <header className="max-w-4xl">
        <p className="eyebrow">From the archive · Policy as code</p>
        <h1 id="title" className="h1 mt-4">{devsecops.title}</h1>
        <p className="mt-4">
          By <Link href="/" rel="author">{person.name}</Link> · Originally published{" "}
          <time dateTime={devsecops.date}>{devsecops.dateDisplay}</time>
        </p>
      </header>

      <aside aria-labelledby="note" className="panel mt-10 max-w-[68ch] p-6 md:p-8">
        <h2 id="note" className="eyebrow">
          Note, <time dateTime={devsecops.republished}>{devsecops.republishedDisplay}</time>
        </h2>
        <p className="mt-4">
          I wrote this in 2019 about applications and microservices. The same argument now applies
          to AI agents: keep authorization outside the agent, treat the policy as code, and test it
          before it ships. <Link href={guardrails.path}>Deterministic Guardrails at the MCP Tool-Call Boundary</Link>{" "}
          applies it to agent tool calls, and <a href={links.raivanaRepo} rel="noopener">Raivana</a> is
          the open-source implementation.
        </p>
        <p className="mt-4 text-[15px] text-muted">
          Republished from my earlier blog. I corrected four typos and pointed the two links at the
          end to archived copies; the rest is unchanged.{" "}
          <a href={devsecops.archiveUrl} rel="noopener">See the 2019 page on the Internet Archive ↗</a>
        </p>
      </aside>

      <div className="prose mt-12" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
