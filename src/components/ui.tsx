import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="h2 mt-3">
        {title}
      </h2>
      {intro && <p className="lede mt-4">{intro}</p>}
    </div>
  );
}

/** Internal links use next/link; external links open in place with rel=noopener. */
export function Card({
  href,
  kicker,
  title,
  children,
  cta,
}: {
  href: string;
  kicker: string;
  title: string;
  children: ReactNode;
  cta: string;
}) {
  const external = href.startsWith("http");
  const inner = (
    <>
      <p className="mono text-[12px] uppercase tracking-wider text-accent">{kicker}</p>
      <h3 className="h3 mt-3">{title}</h3>
      <div className="mt-3 flex-1 text-[15px] text-muted">{children}</div>
      <p className="card-cta mt-6">
        {cta} <span aria-hidden>{external ? "↗" : "→"}</span>
      </p>
    </>
  );
  return external ? (
    <a href={href} rel="noopener" className="card">
      {inner}
    </a>
  ) : (
    <Link href={href} className="card">
      {inner}
    </Link>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}
