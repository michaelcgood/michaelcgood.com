import { chartSvgResponse } from "@/lib/mcpStudy";

export const dynamic = "force-static";

export function GET() {
  return chartSvgResponse("remote-mcp-auth-boundaries");
}
