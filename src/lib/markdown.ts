import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";

export function readContent(file: string) {
  return fs.readFileSync(path.join(process.cwd(), "src/content", file), "utf8");
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export type TocEntry = { id: string; text: string };

/** Render trusted, first-party Markdown to HTML with anchor-linked h2s. */
export function renderArticle(md: string) {
  // The page supplies its own <h1>; drop the document's.
  const body = md.replace(/^# .*\n+/, "");
  const toc: TocEntry[] = [];
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        const plain = text.replace(/[*_`]/g, "");
        const id = slugify(plain);
        if (depth === 2) toc.push({ id, text: plain });
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-label="Link to this section">#</a>${html}</h${depth}>\n`;
      },
      code({ text, lang }: Tokens.Code) {
        const esc = text
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        // Terminal transcripts with box-drawing characters need a font that has those glyphs at the same width,
        // and no language label over their top border.
        const isTty = /[\u2500-\u257F]/.test(text);
        const tty = isTty ? ' class="tty"' : "";
        const label = lang && !isTty ? `<span class="code-lang">${lang}</span>` : "";
        return `<figure class="code">${label}<pre${tty}><code class="language-${lang ?? "text"}">${esc}</code></pre></figure>\n`;
      },
    },
  });
  const html = marked.parse(body, { async: false }) as string;
  return { html, toc };
}
