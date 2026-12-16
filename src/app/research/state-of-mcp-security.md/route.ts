import { mcpStudyData } from "@/lib/mcpStudy";

export const dynamic = "force-static";

/** The locked REPORT.md, byte for byte (its links are relative to the benchmark folder on GitHub). */
export function GET() {
  return new Response(mcpStudyData().report, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
