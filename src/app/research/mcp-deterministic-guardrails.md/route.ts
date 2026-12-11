import { guardrails } from "@/content/site";
import { readContent } from "@/lib/markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(readContent(guardrails.contentFile), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
