import Image from "next/image";
import { bios, talks, speakingVenues, speakingFaq, HEADSHOT, person, mailto } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import JsonLd from "@/components/JsonLd";
import CopyButton from "@/components/CopyButton";
import { breadcrumbLd, faqLd, graph } from "@/lib/jsonld";
import { SectionHeading } from "@/components/ui";
import { Faq } from "@/components/Faq";

export const metadata = pageMeta({
  title: "Speaking & Media Kit",
  description:
    "Book Michael Good on AI agent authorization, MCP security and non-human identity governance. Copy-ready bios and three signature talk abstracts.",
  path: "/speaking/",
  og: "speaking",
});

export default function Speaking() {
  const fullBio = bios.full.join("\n\n");
  return (
    <>
      <JsonLd
        data={graph(
          faqLd(speakingFaq),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Speaking", path: "/speaking/" }]),
        )}
      />
      <header className="container pt-16 pb-12 md:pt-24">
        <p className="eyebrow">Speaking &amp; Media Kit</p>
        <h1 className="h1 mt-4 max-w-3xl">Talks on making AI agent authorization deterministic</h1>
        <p className="lede mt-6 max-w-2xl">
          For program committees and podcast hosts. Everything you need for a CFP review or a
          show page is below, ready to copy.
        </p>
        <ul className="strip mt-8">
          {speakingVenues.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={mailto("Speaking inquiry")} className="btn-primary">
            Speaking inquiry <span aria-hidden>→</span>
          </a>
          <a href="#talks" className="btn-secondary">Signature talks</a>
        </div>
      </header>

      {/* Bios + headshot */}
      <section className="section" aria-labelledby="bios">
        <div className="container grid gap-12 md:grid-cols-[1fr_280px]">
          <div>
            <SectionHeading id="bios" eyebrow="Bios" title="Copy-ready bios" />
            <div className="panel mt-8 p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="eyebrow">Short bio · 3 sentences</h3>
                <CopyButton text={bios.short} label="Copy short bio" />
              </div>
              <p className="mt-4">{bios.short}</p>
            </div>
            <div className="panel mt-5 p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="eyebrow">Full bio · 2 paragraphs</h3>
                <CopyButton text={fullBio} label="Copy full bio" />
              </div>
              {bios.full.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4">{p}</p>
              ))}
            </div>
          </div>
          <aside aria-label="Headshot">
            <Image
              src={HEADSHOT.src}
              alt={HEADSHOT.isPlaceholder ? "Headshot placeholder" : `${person.name}, headshot`}
              width={HEADSHOT.width}
              height={HEADSHOT.height}
              className="w-full rounded-[10px] border border-rule"
            />
            {HEADSHOT.isPlaceholder ? (
              <p className="mt-3 text-[14px] text-muted">
                High-resolution headshot available on request.
              </p>
            ) : (
              <a href={HEADSHOT.hiRes} download className="btn-ghost mt-3">
                Download high-res headshot
              </a>
            )}
          </aside>
        </div>
      </section>

      {/* Talks */}
      <section className="section" aria-labelledby="talks">
        <div className="container">
          <SectionHeading id="talks" eyebrow="Signature talks" title="Three ready-to-book sessions" />
          <div className="mt-10 space-y-6">
            {talks.map((t, i) => (
              <article key={t.slug} id={t.slug} className="panel p-6 md:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <p className="mono text-[13px] text-accent">TALK {String(i + 1).padStart(2, "0")}</p>
                  <CopyButton text={`${t.title}\n\n${t.abstract}`} label="Copy abstract" />
                </div>
                <h3 className="h2 mt-3 max-w-4xl">{t.title}</h3>
                <dl className="meta mt-6">
                  <dt>Format</dt><dd>{t.format}</dd>
                  <dt>Audience</dt><dd>{t.audience}</dd>
                </dl>
                <p className="mt-6 max-w-3xl">{t.abstract}</p>
                <h4 className="eyebrow mt-7">Attendees will learn</h4>
                <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 text-muted">
                  {t.takeaways.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq items={speakingFaq} />

      <section className="container" aria-labelledby="book">
        <div className="panel p-8 md:p-12">
          <h2 id="book" className="h2">Book a session</h2>
          <p className="lede mt-3 max-w-2xl">
            Send the event name, dates, format and audience, and which talk you have in mind.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href={mailto("Speaking inquiry")} className="btn-primary">Email {person.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
