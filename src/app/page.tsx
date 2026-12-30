import Link from "next/link";
import {
  person,
  credibilityStrip,
  pillars,
  links,
  nccoe,
  guardrails,
  raivana,
  patent,
  certification,
  career,
  mailto,
  mcpStudy,
  upstream,
  contributions,
} from "@/content/site";
import { mcpStudyData } from "@/lib/mcpStudy";
import { Card, SectionHeading, Tag } from "@/components/ui";

export default function Home() {
  const study = mcpStudyData();
  return (
    <>
      {/* Hero */}
      <section className="container pt-16 pb-14 md:pt-28 md:pb-20" aria-labelledby="hero-title">
        <p className="eyebrow">
          {person.name}, {certification.short} · {person.jobTitle}, {person.org.name}
        </p>
        <h1 id="hero-title" className="display mt-6 max-w-4xl">
          Deterministic Authorization &amp; Governance for AI Agents and Non-Human Identities
        </h1>
        <p className="lede mt-7 max-w-2xl">
          Twelve-plus years securing federal and enterprise identity, from the U.S. Senate to
          DoD and Intelligence Community programs. I help organizations decide, at every tool
          call, what an autonomous agent may do, on whose authority, and prove it afterward.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={mcpStudy.path} className="btn-primary">
            Read the State of MCP Security study <span aria-hidden>→</span>
          </Link>
          <a href={mailto("Speaking / board inquiry")} className="btn-secondary">
            Speaking &amp; Board Inquiries
          </a>
          <a href={links.raivanaReport} rel="noopener" className="btn-secondary">
            Explore Raivana <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      {/* Credibility strip */}
      <section aria-label="Credentials" className="border-y border-rule bg-surface">
        <ul className="container strip py-5">
          {credibilityStrip.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      {/* Open standards */}
      <section className="container pt-20" aria-labelledby="standards">
        <SectionHeading
          id="standards"
          eyebrow="Open standards"
          title="Shaping how AI agents are authorized"
          intro="Technical input to the bodies writing the rules for agent identity and access."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Card
            href={nccoe.path}
            kicker="NIST NCCoE"
            title="Technical comment on AI agent identity & authorization"
            cta="Read the submission"
          >
            Per-call authorization, delegation-chain intersection, policy as compiled and
            verified code, and decisions as replayable evidence.
          </Card>
          {contributions.slice(0, 2).map((c) => (
            <Card key={c.id} href={c.url} kicker={c.id} title={c.name} cta={c.linkLabel}>
              {c.summary}
            </Card>
          ))}
        </div>
        <p className="mt-6 text-[15px]">
          <Link href="/research/#contributions">All standards work, including the OWASP Top 10 projects →</Link>
        </p>
      </section>

      {/* Pillars */}
      <section className="container py-20" aria-labelledby="pillars">
        <SectionHeading
          id="pillars"
          eyebrow="Focus"
          title="Where I work"
          intro="Authorization that is decided by policy, not by a model, and that an auditor can replay."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-[10px] border border-rule bg-rule md:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.n} className="flex flex-col bg-surface p-7">
              <p className="mono text-[13px] text-accent">{p.n}</p>
              <h3 className="h3 mt-4">{p.title}</h3>
              <p className="mt-3 flex-1 text-[15px] text-muted">{p.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured research & proof */}
      <section className="section" aria-labelledby="featured">
        <div className="container">
          <SectionHeading
            id="featured"
            eyebrow="Research & open-source proof"
            title="Published, reproducible, inspectable"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="grid md:col-span-2">
              <Card
                href={mcpStudy.path}
                kicker={`Research study · ${mcpStudy.dateDisplay}`}
                title={study.headline}
                cta="Read the study"
              >
                {study.cardText}
              </Card>
            </div>
            <Card
              href={guardrails.path}
              kicker={`OWASP ASI02 · ASI03 · ${guardrails.dateDisplay}`}
              title="Deterministic guardrails at the MCP tool-call boundary"
              cta="Read the article"
            >
              A policy enforcement point that decides each agent tool call from identity, destination
              and session taint. Same injected agent: 3 records exfiltrated without it, 0 with it.
            </Card>
            <Card
              href={links.raivanaReport}
              kicker={`Raivana · ${raivana.license}`}
              title="Live Raivana audit report"
              cta="View the live report"
            >
              {raivana.summary}
            </Card>
            <div className="grid md:col-span-2">
              <Card
                href={links.vag}
                kicker="Vector Access Group"
                title="Enterprise IAM architecture & audits"
                cta="Visit Vector Access Group"
              >
                Architecture audits, policy-as-code and AI agent authorization engagements for
                enterprises and regulated organizations.
              </Card>
            </div>
          </div>
          <h3 className="h3 mt-14">Merged upstream</h3>
          <ul className="mt-5 divide-y divide-[var(--rule)] border-y border-rule">
            {upstream.map((u) => (
              <li key={u.url} className="py-4">
                <a href={u.url} rel="noopener" className="font-medium">
                  {u.project} <span aria-hidden>↗</span>
                </a>
                <p className="mt-1 text-[15px] text-muted">
                  {u.detail} {u.date}.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Background */}
      <section className="section" aria-labelledby="background">
        <div className="container grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading id="background" eyebrow="Background" title="Federal-grade identity, applied to agents" />
            <div className="panel mt-8 p-6">
              <p className="eyebrow">Patent</p>
              <p className="mono mt-2 text-[15px]">{patent.short}</p>
              <p className="mt-2 text-[15px] text-muted">
                <em>{patent.title}</em>. {patent.role}.
              </p>
              <a href={patent.url} rel="noopener" className="mt-3 inline-block text-[15px]">
                Google Patents ↗
              </a>
            </div>
          </div>
          <ol className="divide-y divide-[var(--rule)] border-y border-rule">
            {career.map((c) => (
              <li key={c.org} className="py-5">
                <p className="font-medium">
                  {c.role} <span className="text-muted">· {c.org}</span>
                </p>
                <p className="mt-1 text-[15px] text-muted">{c.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section" aria-labelledby="engage">
        <div className="container grid gap-8 md:grid-cols-2">
          <div className="panel p-8">
            <h2 id="engage" className="h3">Speaking</h2>
            <p className="mt-3 text-muted">
              Three ready-to-book sessions on agent authorization, MCP security and NHI governance,
              with copy-ready bios for program committees.
            </p>
            <Link href="/speaking/" className="btn-secondary mt-6">
              Speaking &amp; media kit
            </Link>
          </div>
          <div className="panel p-8">
            <h2 className="h3">Board &amp; advisory</h2>
            <p className="mt-3 text-muted">
              Technical cybersecurity and AI governance counsel for boards, founders and
              VC/PE operating partners.
            </p>
            <Link href="/advisory/" className="btn-secondary mt-6">
              Board &amp; executive advisory
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
