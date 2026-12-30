import Link from "next/link";
import { links, person, patent, nav, LINKEDIN_URL, ORCID_URL, ORCID_ID } from "@/content/site";
import { FEED_PATH } from "@/lib/meta";

export default function SiteFooter() {
  return (
    <footer className="site-footer no-print">
      <div className="container grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="wordmark">{person.name}</p>
          <p className="mt-3 max-w-md text-[15px] text-muted">
            {person.jobTitle}, {person.org.name}. Deterministic authorization and
            governance for AI agents and non-human identities.
          </p>
          <p className="mono mt-4 text-[13px] text-muted">{patent.short}</p>
        </div>
        <nav aria-label="Site">
          <h2 className="eyebrow">Site</h2>
          <ul className="mt-3 space-y-2 text-[15px]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <a href={FEED_PATH}>RSS</a>
            </li>
            <li>
              <a href="/llms.txt">llms.txt</a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Elsewhere">
          <h2 className="eyebrow">Elsewhere</h2>
          <ul className="mt-3 space-y-2 text-[15px]">
            <li><a href={links.vag} rel="noopener">Vector Access Group</a></li>
            <li><a href={links.raivanaRepo} rel="noopener">Raivana on GitHub</a></li>
            <li><a href={links.github} rel="me noopener">GitHub</a></li>
            {LINKEDIN_URL && (
              <li><a href={LINKEDIN_URL} rel="me noopener">LinkedIn</a></li>
            )}
            <li><a href={ORCID_URL} rel="me noopener">ORCID {ORCID_ID}</a></li>
            <li><a href={`mailto:${person.email}`}>{person.email}</a></li>
          </ul>
        </nav>
      </div>
      <div className="container border-t border-rule py-6 text-[13px] text-muted">
        © {new Date().getFullYear()} {person.name}
      </div>
    </footer>
  );
}
