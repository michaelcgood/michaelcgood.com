import { chartSvgResponse } from "@/lib/mcpStudy";

export const dynamic = "force-static";

export function GET() {
  return chartSvgResponse("policy-enforcement-trifecta-gap");
}
