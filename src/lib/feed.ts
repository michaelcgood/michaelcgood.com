import { SITE_URL, person, guardrails, mcpStudy, nccoe } from "@/content/site";
import { readContent, renderArticle } from "@/lib/markdown";
import { mcpStudyBody, mcpStudyData } from "@/lib/mcpStudy";
import { FEED_PATH } from "@/lib/meta";

/**
 * RSS 2.0 with the full text of each article, which syndicators such as Security Boulevard require.
 * Every item opens with a link to the original, so a republished copy still credits this site.
 */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const rfc822 = (date: string) => new Date(`${date}T12:00:00Z`).toUTCString();

/** Article HTML that still works away from the site: no heading anchors, absolute links. */
function portable(md: string, url: string) {
  return renderArticle(md)
    .html.replace(/<a class="anchor"[^>]*>#<\/a>/g, "")
    .replace(/<span class="code-lang">[^<]*<\/span>/g, "")
    .replace(/(href|src)="#/g, `$1="${url}#`)
    .replace(/(href|src)="\//g, `$1="${SITE_URL}/`);
}

/** The study was hand-checked after its report was locked, so the feed states that before the report. */
function studyHtml(url: string) {
  const { lead, rest } = mcpStudyBody();
  const { review } = mcpStudy;
  const sum = (k: "right" | "wrong" | "unclear") => review.checks.reduce((n, c) => n + c[k], 0);
  return (
    `<p><strong>${esc(mcpStudyData().headline)}.</strong> ${esc(mcpStudyData().cardText)}</p>\n` +
    `<p>These are scanner results, not confirmed findings. I checked a random sample of ${review.sampled} of ` +
    `${review.totalFlags} flags by hand: ${sum("right")} were right, ${sum("wrong")} were wrong and ${sum("unclear")} were ` +
    `unclear. <a href="${url}#accuracy">How accurate is the scanner?</a></p>\n` +
    portable(`${lead}\n${rest}`, url)
  );
}

export function feedXml() {
  const items = [
    {
      title: mcpStudy.title,
      path: mcpStudy.path,
      date: mcpStudy.date,
      summary: mcpStudyData().abstract,
      html: studyHtml,
      tags: mcpStudy.keywords,
    },
    {
      title: guardrails.title,
      path: guardrails.path,
      date: guardrails.date,
      summary: guardrails.abstract,
      html: (url: string) =>
        `<p>${esc(guardrails.disclosure)}</p>\n${portable(readContent(guardrails.contentFile), url)}`,
      tags: guardrails.keywords,
    },
    {
      title: nccoe.shortTitle,
      path: nccoe.path,
      date: nccoe.date,
      summary: nccoe.abstract,
      html: (url: string) => portable(readContent("nccoe-submission.md"), url),
      tags: nccoe.keywords,
    },
  ];
  const updated = [...items.map((i) => i.date), mcpStudy.review.noted].sort().at(-1)!;

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${esc(person.name)}: research and articles</title>
<link>${SITE_URL}/</link>
<description>${esc(person.tagline)}</description>
<language>en-us</language>
<lastBuildDate>${rfc822(updated)}</lastBuildDate>
<atom:link href="${SITE_URL}${FEED_PATH}" rel="self" type="application/rss+xml"/>
${items
  .map((i) => {
    const url = `${SITE_URL}${i.path}`;
    const origin = `<p><em>By ${esc(person.name)}. Originally published at <a href="${url}">${url}</a>.</em></p>\n`;
    return `<item>
<title>${esc(i.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${rfc822(i.date)}</pubDate>
<dc:creator>${esc(person.name)}</dc:creator>
${i.tags.map((t) => `<category>${esc(t)}</category>`).join("\n")}
<description>${esc(i.summary)}</description>
<content:encoded>${cdata(origin + i.html(url))}</content:encoded>
</item>`;
  })
  .join("\n")}
</channel>
</rss>
`;
}
