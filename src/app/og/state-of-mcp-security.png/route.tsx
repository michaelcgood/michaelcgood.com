import { ogImage } from "@/lib/og";
import { ogCards } from "@/lib/ogCards";
import { mcpStudyData } from "@/lib/mcpStudy";

export const dynamic = "force-static";

export function GET() {
  // The headline number comes from the locked results, not from ogCards.
  return ogImage({ kicker: ogCards["state-of-mcp-security"].kicker, title: mcpStudyData().ogTitle });
}
