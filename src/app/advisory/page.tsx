import { boardPillars, advisoryFaq, certification, links, mailto, person, patent } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, faqLd, graph } from "@/lib/jsonld";
import { SectionHeading } from "@/components/ui";
import { Faq } from "@/components/Faq";

export const metadata = pageMeta({
  title: "Board & Executive Advisory",
  description:
    "Michael Good advises boards, founders and VC/PE partners on AI agent risk, zero-trust IAM, federal market readiness and commercializing security IP.",
  path: "/advisory/",
  og: "advisory",
});

export default function Advisory() {
  return (
    <>
      <JsonLd
        data={graph(
          faqLd(advisoryFaq),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Advisory", path: "/advisory/" }]),
        )}
      />
      <header className="container pt-16 pb-12 md:pt-24">
        <p className="eyebrow">Board &amp; Executive Advisory</p>
        <h1 className="h1 mt-4 max-w-3xl">
          Technical judgment on AI agent and identity risk, at the board table
        </h1>
        <p className="lede mt-6 max-w-2xl">
          For VC and PE operating partners, startup founders and enterprise boards that need a
          practitioner who has governed identity for the U.S. Senate, is a CISSP
          and patent co-inventor, and works on the standards that will define AI agent
          authorization.
        </p>
        <div className="mt-8">
          <a href={mailto("Board / advisory inquiry")} className="btn-primary">
            Board &amp; advisory inquiry <span aria-hidden>→</span>
          </a>
        </div>
      </header>

      <section className="section" aria-labelledby="value">
        <div className="container">
          <SectionHeading id="value" eyebrow="Board value" title="What I bring" />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[10px] border border-rule bg-rule md:grid-cols-2">
            {boardPillars.map((b, i) => (
              <article key={b.title} className="bg-surface p-7 md:p-9">
                <p className="mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="h3 mt-3">{b.title}</h3>
                <p className="mt-3 text-muted">{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="engagement">
        <div className="container">
          <SectionHeading
            id="engagement"
            eyebrow="How to engage"
            title="Two distinct paths"
            intro="Governance roles and delivery engagements are kept separate, so independence is never in question."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="card">
              <p className="eyebrow">Personal capacity</p>
              <h3 className="h3 mt-3">Board &amp; advisory roles</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] text-muted">
                <li>Board, advisory board and technical advisor seats</li>
                <li>Technical diligence support for VC/PE operating partners</li>
                <li>Product and go-to-market counsel for identity and AI security founders</li>
                <li>Oversight of AI agent and identity risk for enterprise boards</li>
              </ul>
              <a href={mailto("Board / advisory inquiry")} className="card-cta mt-8">
                Contact {person.name} →
              </a>
            </article>
            <article className="card">
              <p className="eyebrow">Via {person.org.name}</p>
              <h3 className="h3 mt-3">Architecture audits &amp; retainers</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] text-muted">
                <li>Enterprise IAM and zero-trust architecture audits</li>
                <li>Non-human identity and MCP inventory assessments</li>
                <li>Policy-as-code design across NGAC, XACML, Cedar and OPA/Rego</li>
                <li>AI agent authorization architecture and ongoing retainers</li>
              </ul>
              <a href={links.vag} rel="noopener" className="card-cta mt-8">
                Visit {person.org.name} ↗
              </a>
            </article>
          </div>
          <p className="mono mt-8 text-[13px] text-muted">
            {patent.short} · Co-inventor · {patent.title}
          </p>
          <p className="mono mt-2 text-[13px] text-muted">
            {certification.short} · {certification.issuer.name} · Certified since {certification.since}
          </p>
        </div>
      </section>

      <Faq items={advisoryFaq} />
    </>
  );
}
