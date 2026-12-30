import Link from "next/link";
import { nccoe, guardrails, mcpStudy, devsecops, contributions, patent, standards, links, raivana } from "@/content/site";
import { mcpStudyData } from "@/lib/mcpStudy";
import { pageMeta } from "@/lib/meta";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, graph } from "@/lib/jsonld";
import { Card, SectionHeading, Tag } from "@/components/ui";

export const metadata = pageMeta({
  title: "Standards & Research",
  description:
    "Michael Good on AI agent and NHI authorization: the State of MCP Security (2026) study, NIST NCCoE technical comment, deterministic MCP guardrails, proposals to OpenID AuthZEN and OWASP, OASIS XACML and U.S. Patent 10,606,957 B1.",
  path: "/research/",
  og: "research",
});

export default function Research() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Research", path: "/research/" }]))} />
      <header className="container pt-16 pb-12 md:pt-24">
        <p className="eyebrow">Standards &amp; Research</p>
        <h1 className="h1 mt-4 max-w-3xl">Standards work for authorizing agents and non-human identities</h1>
        <p className="lede mt-6 max-w-2xl">
          Technical input to NIST, OpenID AuthZEN, OWASP and OASIS, and an open reference
          implementation anyone can run to reproduce the results.
        </p>
      </header>

      <section className="container pb-16" aria-labelledby="nist">
        <h2 id="nist" className="sr-only">Published research</h2>
        <Link href={mcpStudy.path} className="card mb-5 md:p-10">
          <p className="mono text-[12px] uppercase tracking-wider text-accent">
            Research study · MCP security · {mcpStudy.dateDisplay}
          </p>
          <h3 className="h2 mt-4 max-w-3xl">
            {mcpStudy.title}: {mcpStudyData().subtitle}
          </h3>
          <p className="mt-4 max-w-3xl text-muted">{mcpStudyData().abstract}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Benchmark", "Lethal trifecta", "Remote auth", "NHI credentials", "Rego v1", "Cedar", "AuthZEN"].map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <p className="card-cta mt-8">Read the study →</p>
        </Link>
        <Link href={nccoe.path} className="card md:p-10">
          <p className="mono text-[12px] uppercase tracking-wider text-accent">
            NIST NCCoE · Technical comment · {nccoe.dateDisplay}
          </p>
          <h3 className="h2 mt-4 max-w-3xl">{nccoe.title}</h3>
          <p className="mt-4 max-w-3xl text-muted">{nccoe.abstract}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["§4 Authorization", "§5 Auditing", "§6 Prompt injection", "NGAC", "XACML", "Cedar", "Rego"].map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <p className="card-cta mt-8">Read the full submission →</p>
        </Link>
        <Link href={guardrails.path} className="card mt-5 md:p-10">
          <p className="mono text-[12px] uppercase tracking-wider text-accent">
            OWASP ASI02 · ASI03 · Article · {guardrails.dateDisplay}
          </p>
          <h3 className="h2 mt-4 max-w-3xl">{guardrails.title}</h3>
          <p className="mt-4 max-w-3xl text-muted">{guardrails.abstract}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["MCP", "Lethal trifecta", "Session taint", "Cedar", "Rego", "Decision logs"].map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <p className="card-cta mt-8">Read the article →</p>
        </Link>
        <Link href={devsecops.path} className="card mt-5 md:p-10">
          <p className="mono text-[12px] uppercase tracking-wider text-accent">
            From the archive · Policy as code · {devsecops.dateDisplay}
          </p>
          <h3 className="h3 mt-4 max-w-3xl">{devsecops.title}</h3>
          <p className="mt-4 max-w-3xl text-muted">{devsecops.abstract}</p>
          <p className="card-cta mt-8">Read the 2019 article →</p>
        </Link>
      </section>

      <section className="section" aria-labelledby="contributions">
        <div className="container">
          <SectionHeading id="contributions" eyebrow="Open standards" title="Shaping how AI agents are authorized" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {contributions.map((o) => (
              <article key={o.id} className="card">
                <div className="flex items-center justify-between gap-4">
                  <p className="mono text-[12px] uppercase tracking-wider text-accent">{o.id}</p>
                  <span className="tag">{o.status}</span>
                </div>
                <h3 className="h3 mt-3">{o.name}</h3>
                <p className="mt-3 text-[15px] text-muted">{o.body}</p>
                <ul className="mt-5 space-y-1">
                  {o.items.map((i) => (
                    <li key={i} className="mono text-[13px]">{i}</li>
                  ))}
                </ul>
                <a href={o.url} rel="noopener" className="card-cta mt-6">
                  {o.linkLabel} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ip">
        <div className="container grid gap-5 md:grid-cols-2">
          <h2 id="ip" className="sr-only">Patent and open source</h2>
          <Card href={patent.url} kicker={patent.short} title={patent.title} cta="View on Google Patents">
            {patent.role}. The method behind compiling natural-language policy into logical access
            control policy.
          </Card>
          <Card href={links.raivanaRepo} kicker={`Raivana · ${raivana.license}`} title="Reference implementation" cta="View on GitHub">
            <ul className="list-disc space-y-1 pl-5">
              {raivana.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="section" aria-labelledby="standards">
        <div className="container">
          <SectionHeading id="standards" eyebrow="Standards bodies" title="Participation" />
          <dl className="meta mt-10 max-w-3xl">
            {standards.map((s) => (
              <div key={s.id} className="contents">
                <dt>{s.id}</dt>
                <dd>
                  {s.name} <span className="text-muted">· {s.role}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
