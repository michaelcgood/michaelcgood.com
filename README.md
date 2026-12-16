# michaelcgood.com

Personal site of Michael Good: deterministic authorization and governance for AI agents and non-human identities.

Next.js (App Router) with `output: "export"`: every route is prerendered to static HTML in `out/` and deployed on Vercel. Canonical host: `https://michaelcgood.com`.

## Editing content

All facts (bios, credentials, talks, links, FAQs) live in [`src/content/site.ts`](src/content/site.ts). Pages, JSON-LD, `/llms.txt` and `/llms-full.txt` all read from it.

- The NIST NCCoE submission is [`src/content/nccoe-submission.md`](src/content/nccoe-submission.md) (verbatim; also served at `/research/nist-nccoe-agent-identity.md`).
- Placeholders to fill in: `LINKEDIN_URL` and `HEADSHOT` at the top of `site.ts`.
- Social cards are generated at build time from [`src/lib/ogCards.ts`](src/lib/ogCards.ts) to `/og/<page>.png`.

## State of MCP Security study

`/research/state-of-mcp-security/` is rendered from the locked study files in
[`src/content/state-of-mcp-security/`](src/content/state-of-mcp-security/): `REPORT.md` and `results-summary.json`,
copied byte for byte from a raivana commit. `source.json` records that commit and each file's SHA-256, and the
build fails if a file no longer matches it. Charts, key figures, the abstract and the social card all read their
numbers from `results-summary.json`.

```bash
node scripts/sync-mcp-study.mjs ~/Documents/raivana [commit]   # copy the locked report and results (default: main)
npm run build
node scripts/export-mcp-study-assets.mjs                       # PDF and 1200x675 chart PNGs, from out/, via Chrome
npm run build                                                  # include them in out/
```

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
npm run lint
```

Before changing framework code, read the bundled docs in `node_modules/next/dist/docs/` (see `AGENTS.md`).
