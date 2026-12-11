import Link from "next/link";
import { nav, mailto, person } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="site-header no-print">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="container flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <Link href="/" className="wordmark">
          {person.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="nav-link">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={mailto("Speaking / board inquiry")} className="nav-cta">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
