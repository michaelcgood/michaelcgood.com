# michaelcgood.com

Personal site of Michael Good: deterministic authorization and governance for AI agents and non-human identities.

Next.js (App Router) with `output: "export"`: every route is prerendered to static HTML in `out/` and deployed on Vercel. Canonical host: `https://michaelcgood.com`.

## Editing content

All facts (bios, credentials, talks, links, FAQs) live in [`src/content/site.ts`](src/content/site.ts). Pages, JSON-LD, `/llms.txt` and `/llms-full.txt` all read from it.

- The NIST NCCoE submission is [`src/content/nccoe-submission.md`](src/content/nccoe-submission.md) (verbatim; also served at `/research/nist-nccoe-agent-identity.md`).
- Placeholders to fill in: `LINKEDIN_URL` and `HEADSHOT` at the top of `site.ts`.
- Social cards are generated at build time from [`src/lib/ogCards.ts`](src/lib/ogCards.ts) to `/og/<page>.png`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
npm run lint
```

Before changing framework code, read the bundled docs in `node_modules/next/dist/docs/` (see `AGENTS.md`).
