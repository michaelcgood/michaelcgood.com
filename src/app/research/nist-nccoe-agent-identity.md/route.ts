import { readContent } from "@/lib/markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(readContent("nccoe-submission.md"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
