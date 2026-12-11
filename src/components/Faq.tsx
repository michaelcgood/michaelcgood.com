import { SectionHeading } from "@/components/ui";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="section" aria-labelledby="faq">
      <div className="container">
        <SectionHeading id="faq" eyebrow="FAQ" title="Common questions" />
        <dl className="mt-10 max-w-3xl divide-y divide-[var(--rule)] border-y border-rule">
          {items.map((f) => (
            <div key={f.q} className="py-6">
              <dt className="font-medium">{f.q}</dt>
              <dd className="mt-2 text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
